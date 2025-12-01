<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Event extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'code',
        'name',
        'date',
        'location',
        'depart_date',
        'return_date',
        'depart_city',
        'destinations',
        'description',
    ];

    protected $casts = [
        'date' => 'date',
        'depart_date' => 'date',
        'return_date' => 'date',
    ];

    public function packages(): HasMany
    {
        return $this->hasMany(Package::class);
    }
}
