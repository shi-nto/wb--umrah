<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Package extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'type_pack',
        'category',
        'programme',
        'agent_id',
        'event_id',
    ];

    public function agent(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function event(): BelongsTo
    {
        return $this->belongsTo(Event::class);
    }

    public function reservations(): HasMany
    {
        return $this->hasMany(Reservation::class);
    }

    public function packageHotels(): HasMany
    {
        return $this->hasMany(PackageHotel::class);
    }

    public function packageTransports(): HasMany
    {
        return $this->hasMany(PackageTransport::class);
    }

    public function packageRooms(): HasMany
    {
        return $this->hasMany(PackageRoom::class);
    }
}
