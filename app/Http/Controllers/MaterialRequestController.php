<?php

namespace App\Http\Controllers;

use App\Actions\Stock\StockOutAction;
use App\Models\MaterialRequest;
use App\Models\Sparepart;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class MaterialRequestController extends Controller
{
    public function index(Request $request): Response
    {
        $source = $request->string('source', 'ALL')->toString();
        $status = $request->string('status', 'ALL')->toString();

        $requests = MaterialRequest::query()
            ->with([
                'line:id,name',
                'machine:id,name',
                'requester:id,name',
                'approver:id,name',
                'items.sparepart:id,material_number,part_name,actual_stock,unit,price_per_unit,status',
            ])
            ->when($source !== 'ALL', fn ($q) => $q->where('source_type', $source))
            ->when($status !== 'ALL', fn ($q) => $q->where('status', $status))
            ->orderByRaw("CASE WHEN status = 'PENDING_GUDANG' THEN 0 ELSE 1 END")
            ->latest()
            ->limit(60)
            ->get()
            ->map(fn (MaterialRequest $mr) => [
                'id' => $mr->id,
                'request_code' => $mr->request_code,
                'source_type' => $mr->source_type,
                'status' => $mr->status,
                'line_name' => $mr->line?->name ?? '-',
                'machine_name' => $mr->machine?->name ?? '-',
                'requester_name' => $mr->requester?->name ?? '-',
                'approver_name' => $mr->approver?->name,
                'notes' => $mr->notes,
                'rejection_note' => $mr->rejection_note,
                'total_cost' => (float) $mr->total_cost,
                'downtime_record_id' => $mr->downtime_record_id,
                'maintenance_schedule_id' => $mr->maintenance_schedule_id,
                'created_at' => $mr->created_at?->toIso8601String(),
                'approved_at' => $mr->approved_at?->toIso8601String(),
                'items' => $mr->items->map(fn ($item) => [
                    'id' => $item->id,
                    'sparepart_id' => $item->sparepart_id,
                    'material_number' => $item->sparepart?->material_number ?? '-',
                    'part_name' => $item->sparepart?->part_name ?? '-',
                    'actual_stock' => (int) ($item->sparepart?->actual_stock ?? 0),
                    'unit' => $item->sparepart?->unit ?? 'pcs',
                    'qty_requested' => $item->qty_requested,
                    'qty_approved' => $item->qty_approved,
                    'unit_price' => (float) ($item->sparepart?->price_per_unit ?? $item->unit_price_snapshot),
                    'subtotal' => (float) $item->subtotal,
                ])->values()->all(),
            ]);

        $stats = [
            'pending' => MaterialRequest::where('status', MaterialRequest::STATUS_PENDING)->count(),
            'pending_pm' => MaterialRequest::where('status', MaterialRequest::STATUS_PENDING)->where('source_type', MaterialRequest::SOURCE_PM)->count(),
            'pending_downtime' => MaterialRequest::where('status', MaterialRequest::STATUS_PENDING)->where('source_type', MaterialRequest::SOURCE_DOWNTIME)->count(),
            'fulfilled_today' => MaterialRequest::where('status', MaterialRequest::STATUS_FULFILLED)->whereDate('approved_at', today())->count(),
        ];

        return Inertia::render('material-requests/Index', [
            'materialRequests' => $requests,
            'stats' => $stats,
            'filters' => [
                'source' => $source,
                'status' => $status,
            ],
        ]);
    }

    public function approve(Request $request, MaterialRequest $materialRequest, StockOutAction $stockOutAction): RedirectResponse
    {
        $user = $request->user();

        try {
            DB::transaction(function () use ($materialRequest, $user, $stockOutAction) {
                $lockedMr = MaterialRequest::with(['items.sparepart'])
                    ->whereKey($materialRequest->id)
                    ->lockForUpdate()
                    ->firstOrFail();

                if ($lockedMr->status !== MaterialRequest::STATUS_PENDING) {
                    throw ValidationException::withMessages([
                        'status' => 'Material Request ini sudah diproses sebelumnya.',
                    ]);
                }

                $totalCost = 0;

                foreach ($lockedMr->items as $item) {
                    $sparepart = Sparepart::findOrFail($item->sparepart_id);
                    $unitPrice = (float) ($sparepart->price_per_unit ?? $item->unit_price_snapshot ?? 0);
                    $subtotal = $unitPrice * $item->qty_requested;
                    $totalCost += $subtotal;

                    $stockOutAction->execute($sparepart, [
                        'quantity' => $item->qty_requested,
                        'line_id' => $lockedMr->line_id,
                        'material_request_id' => $lockedMr->id,
                        'price_per_unit' => $unitPrice,
                        'remarks' => "[{$lockedMr->request_code}] {$lockedMr->source_type}".($lockedMr->notes ? " — {$lockedMr->notes}" : ''),
                    ], $user->id);

                    $item->update([
                        'qty_approved' => $item->qty_requested,
                        'unit_price_snapshot' => $unitPrice,
                        'subtotal' => $subtotal,
                    ]);
                }

                $lockedMr->update([
                    'status' => MaterialRequest::STATUS_FULFILLED,
                    'approver_user_id' => $user->id,
                    'approved_at' => now(),
                    'total_cost' => $totalCost,
                ]);

                // Sync part cost automatically to Downtime Record or Maintenance Schedule
                if ($lockedMr->source_type === MaterialRequest::SOURCE_DOWNTIME && $lockedMr->downtime_record_id) {
                    DB::table('downtime_records')
                        ->where('id', $lockedMr->downtime_record_id)
                        ->increment('total_part_cost', $totalCost);
                } elseif ($lockedMr->source_type === MaterialRequest::SOURCE_PM && $lockedMr->maintenance_schedule_id) {
                    DB::table('maintenance_schedules')
                        ->where('id', $lockedMr->maintenance_schedule_id)
                        ->increment('total_part_cost', $totalCost);
                }
            });
        } catch (ValidationException $e) {
            $firstMessage = collect($e->errors())->flatten()->first() ?? 'Gagal memproses Material Request.';

            return back()->with('error', $firstMessage);
        }

        Cache::forget('dashboard.stats');

        return back()->with('success', "Material Request {$materialRequest->request_code} disetujui, stok keluar & biaya maintenance tersinkron!");
    }

    public function reject(Request $request, MaterialRequest $materialRequest): RedirectResponse
    {
        $validated = $request->validate([
            'rejection_note' => ['required', 'string', 'min:3', 'max:1000'],
        ]);

        if ($materialRequest->status !== MaterialRequest::STATUS_PENDING) {
            return back()->with('error', 'Material Request ini sudah diproses.');
        }

        $materialRequest->update([
            'status' => MaterialRequest::STATUS_REJECTED,
            'approver_user_id' => $request->user()->id,
            'approved_at' => now(),
            'rejection_note' => $validated['rejection_note'],
        ]);

        return back()->with('success', "Material Request {$materialRequest->request_code} ditolak.");
    }
}

