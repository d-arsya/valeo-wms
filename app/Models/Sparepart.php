<?php

namespace App\Models;

use App\Models\Traits\HasStockStatus;
use App\Observers\SparepartObserver;
use Illuminate\Database\Eloquent\Attributes\ObservedBy;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[ObservedBy(SparepartObserver::class)]
class Sparepart extends Model
{
    /** @use HasFactory<\Database\Factories\SparepartFactory> */
    use HasFactory, HasStockStatus;

    protected $fillable = [
        'material_number',
        'part_name',
        'specification',
        'brand_id',
        'category_id',
        'bin_id',
        'safety_stock',
        'actual_stock',
        'last_po_number',
        'last_supplier',
        'last_gr_date',
        'price_per_unit',
        'status',
        'qr_code_path',
    ];

    public function brand()
    {
        return $this->belongsTo(Brand::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function bin()
    {
        return $this->belongsTo(Bin::class);
    }

    public function activityLogs()
    {
        return $this->hasMany(ActivityLog::class);
    }

    /**
     * Record a stock in transaction.
     */
    public function recordStockIn(array $data, ?User $user)
    {
        return \Illuminate\Support\Facades\DB::transaction(function () use ($data, $user) {
            $this->update([
                'actual_stock' => $this->actual_stock + $data['quantity'],
                'last_po_number' => $data['po_number'],
                'last_supplier' => $data['supplier'],
                'last_gr_date' => $data['gr_date'],
                'price_per_unit' => $data['price_per_unit'],
            ]);

            return $this->activityLogs()->create([
                'user_id' => $user?->id,
                'type' => 'IN',
                'quantity' => $data['quantity'],
                'remarks' => $data['remarks'] ?? null,
                'po_number' => $data['po_number'],
                'gr_date' => $data['gr_date'],
                'price_per_unit' => $data['price_per_unit'],
                'performed_at' => now(),
            ]);
        });
    }

    /**
     * Record a stock out transaction.
     */
    public function recordStockOut(array $data)
    {
        return \Illuminate\Support\Facades\DB::transaction(function () use ($data) {
            $this->update([
                'actual_stock' => $this->actual_stock - $data['quantity'],
            ]);

            return $this->activityLogs()->create([
                'user_id' => $data['user_id'],
                'type' => 'OUT',
                'quantity' => $data['quantity'],
                'remarks' => $data['remarks'] ?? null,
                'performed_at' => now(),
            ]);
        });
    }
}
