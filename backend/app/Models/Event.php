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
        'date' => 'date:Y-m-d',
        'depart_date' => 'date:Y-m-d',
        'return_date' => 'date:Y-m-d',
    ];

    public function packages(): HasMany
    {
        return $this->hasMany(Package::class);
    }
}
