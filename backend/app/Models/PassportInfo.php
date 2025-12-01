<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class PassportInfo extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'pilgrim_id',
        'numero_passeport',
        'date_delivrance',
        'date_expiration',
    ];

    protected $casts = [
        'date_delivrance' => 'date',
        'date_expiration' => 'date',
    ];

    public function pilgrim(): BelongsTo
    {
        return $this->belongsTo(Pilgrim::class);
    }
}
