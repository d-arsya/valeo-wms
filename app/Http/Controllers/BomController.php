<?php

namespace App\Http\Controllers;

use App\Models\Machine;
use App\Models\Sparepart;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BomController extends Controller
{
    public function index(): Response
    {
        $machines = Machine::query()
            ->with([
                'line:id,name',
                'spareparts:id,material_number,part_name,actual_stock,unit,price_per_unit,status',
            ])
            ->orderBy('line_id')
            ->orderBy('name')
            ->get()
            ->map(fn (Machine $m) => [
                'id' => $m->id,
                'name' => $m->name,
                'line_name' => $m->line?->name ?? '-',
                'spareparts' => $m->spareparts->map(fn (Sparepart $sp) => [
                    'id' => $sp->id,
                    'material_number' => $sp->material_number,
                    'part_name' => $sp->part_name,
                    'actual_stock' => $sp->actual_stock,
                    'unit' => $sp->unit ?? 'pcs',
                    'status' => $sp->status,
                    'qty_typical' => (int) $sp->pivot->qty_typical,
                    'is_critical' => (bool) $sp->pivot->is_critical,
                    'notes' => $sp->pivot->notes,
                ])->values()->all(),
            ]);

        $spareparts = Sparepart::query()
            ->orderBy('part_name')
            ->get(['id', 'material_number', 'part_name', 'actual_stock', 'unit']);

        return Inertia::render('bom/Index', [
            'machines' => $machines,
            'spareparts' => $spareparts,
        ]);
    }

    public function store(Request $request, Machine $machine): RedirectResponse
    {
        $validated = $request->validate([
            'sparepart_id' => ['required', 'integer', 'exists:spareparts,id'],
            'qty_typical' => ['required', 'integer', 'min:1', 'max:500'],
            'is_critical' => ['boolean'],
            'notes' => ['nullable', 'string', 'max:255'],
        ]);

        $machine->spareparts()->syncWithoutDetaching([
            $validated['sparepart_id'] => [
                'qty_typical' => $validated['qty_typical'],
                'is_critical' => (bool) ($validated['is_critical'] ?? false),
                'notes' => $validated['notes'] ?? null,
            ],
        ]);

        return back()->with('success', "BOM mesin {$machine->name} berhasil diperbarui.");
    }

    public function destroy(Machine $machine, Sparepart $sparepart): RedirectResponse
    {
        $machine->spareparts()->detach($sparepart->id);

        return back()->with('success', "Part dihapus dari BOM {$machine->name}.");
    }
}

