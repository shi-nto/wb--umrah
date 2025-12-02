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
        'date_delivrance' => 'date:Y-m-d',
        'date_expiration' => 'date:Y-m-d',
    ];

    public function pilgrim(): BelongsTo
    {
        return $this->belongsTo(Pilgrim::class);
    }
}
