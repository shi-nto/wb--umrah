<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Hotel extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'nom',
        'ville',
        'distance_masjid',
    ];

    public function rooms(): HasMany
    {
        return $this->hasMany(Room::class);
    }

    public function packageHotels(): HasMany
    {
        return $this->hasMany(PackageHotel::class);
    }
}
