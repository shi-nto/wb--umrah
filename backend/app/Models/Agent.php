<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Agent extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'nom',
        'telephone',
    ];

    public function packages(): HasMany
    {
        return $this->hasMany(Package::class);
    }
}
