<?php

namespace App\Actions\Stock;

use App\Models\ActivityLog;
use App\Models\Sparepart;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class StockOutAction
{
    public function execute(Sparepart $sparepart, array $data, int $userId): void
    {
        DB::transaction(function () use ($sparepart, $data, $userId) {
            $lockedSparepart = Sparepart::query()
                ->whereKey($sparepart->getKey())
                ->lockForUpdate()
                ->firstOrFail();

            if ($data['quantity'] > $lockedSparepart->actual_stock) {
                throw ValidationException::withMessages([
                    'quantity' => "Stok {$lockedSparepart->part_name} tidak mencukupi (tersedia: {$lockedSparepart->actual_stock}, diminta: {$data['quantity']}).",
                ]);
            }

            $lockedSparepart->update([
                'actual_stock' => $lockedSparepart->actual_stock - $data['quantity'],
            ]);

            ActivityLog::create([
                'sparepart_id' => $lockedSparepart->id,
                'user_id' => $userId,
                'line_id' => $data['line_id'] ?? null,
                'material_request_id' => $data['material_request_id'] ?? null,
                'type' => 'OUT',
                'quantity' => $data['quantity'],
                'price_per_unit' => $data['price_per_unit'] ?? $lockedSparepart->price_per_unit,
                'remarks' => $data['remarks'] ?? null,
            ]);
        });

        Cache::forget('dashboard.stats');
    }
}
