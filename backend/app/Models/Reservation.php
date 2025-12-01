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
    ];

    protected $casts = [
        'total_prix' => 'decimal:2',
        'montant_paye' => 'decimal:2',
        'selectionne' => 'boolean',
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
        return floatval($this->total_prix - $this->montant_paye);
    }
}
