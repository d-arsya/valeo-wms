<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Machine extends Model
{
    protected $fillable = ['line_id', 'name'];

    public function line(): BelongsTo
    {
        return $this->belongsTo(Line::class);
    }

    public function spareparts(): BelongsToMany
    {
        return $this->belongsToMany(Sparepart::class, 'machine_spareparts')
            ->withPivot(['qty_typical', 'is_critical', 'notes'])
            ->withTimestamps();
    }
}

