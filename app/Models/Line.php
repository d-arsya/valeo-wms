<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Line extends Model
{
    protected $fillable = ['product_id', 'name'];

    public function machines(): HasMany
    {
        return $this->hasMany(Machine::class);
    }
}

