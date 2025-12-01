<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Relationship extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'pilgrim_a_id',
        'pilgrim_b_id',
        'relation_type',
    ];

    public function pilgrimA(): BelongsTo
    {
        return $this->belongsTo(Pilgrim::class, 'pilgrim_a_id');
    }

    public function pilgrimB(): BelongsTo
    {
        return $this->belongsTo(Pilgrim::class, 'pilgrim_b_id');
    }
}
