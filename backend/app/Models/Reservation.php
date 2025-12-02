<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Reservation extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'pilgrim_id',
        'package_id',
        'room_id',
        'total_prix',
        'montant_paye',
        'selectionne',
        'remaining_balance',
    ];

    protected $casts = [
        'total_prix' => 'decimal:2',
        'montant_paye' => 'decimal:2',
        'selectionne' => 'boolean',
        'remaining_balance' => 'decimal:2',
    ];

    public function pilgrim(): BelongsTo
    {
        return $this->belongsTo(Pilgrim::class);
    }

    public function package(): BelongsTo
    {
        return $this->belongsTo(Package::class);
    }

    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    public function getRemainingBalanceAttribute(): float
    {
        // If a manual remaining_balance is stored in the attributes, return it.
        if (array_key_exists('remaining_balance', $this->attributes) && $this->attributes['remaining_balance'] !== null) {
            return floatval($this->attributes['remaining_balance']);
        }

        // Otherwise, compute it from total_prix - montant_paye
        return floatval($this->total_prix - $this->montant_paye);
    }
}
