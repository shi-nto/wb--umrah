<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Transport extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'type',
        'provider',
        'depart_city',
        'arrive_city',
        'depart_date',
        'arrive_date',
        'status',
        'reference',
        'price',
    ];

    protected $casts = [
        'depart_date' => 'datetime:Y-m-d H:i:s',
        'arrive_date' => 'datetime:Y-m-d H:i:s',
        'price' => 'decimal:2',
    ];

    public function packageTransports(): HasMany
    {
        return $this->hasMany(PackageTransport::class);
    }
}
