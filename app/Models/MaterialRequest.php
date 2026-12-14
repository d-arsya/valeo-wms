<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class MaterialRequest extends Model
{
    public const SOURCE_PM = 'PREVENTIVE_MAINTENANCE';
    public const SOURCE_DOWNTIME = 'DOWNTIME_REPAIR';

    public const STATUS_PENDING = 'PENDING_GUDANG';
    public const STATUS_FULFILLED = 'FULFILLED';
    public const STATUS_REJECTED = 'REJECTED';

    protected $fillable = [
        'request_code',
        'source_type',
        'line_id',
        'machine_id',
        'maintenance_schedule_id',
        'downtime_record_id',
        'requester_user_id',
        'approver_user_id',
        'status',
        'notes',
        'rejection_note',
        'total_cost',
        'approved_at',
    ];

    protected function casts(): array
    {
        return [
            'total_cost' => 'decimal:2',
            'approved_at' => 'datetime',
        ];
    }

    public function line(): BelongsTo
    {
        return $this->belongsTo(Line::class);
    }

    public function machine(): BelongsTo
    {
        return $this->belongsTo(Machine::class);
    }

    public function requester(): BelongsTo
    {
        return $this->belongsTo(User::class, 'requester_user_id');
    }

    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approver_user_id');
    }

    public function items(): HasMany
    {
        return $this->hasMany(MaterialRequestItem::class);
    }
}

