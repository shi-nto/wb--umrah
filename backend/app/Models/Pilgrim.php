<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Pilgrim extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'type_pilgrim',
        'sexe',
        'nom_francais',
        'prenom_francais',
        'nom_arabe',
        'prenom_arabe',
        'date_naissance',
        'ville',
        'tel_1',
        'tel_2',
        'type_diabete',
        'commentaire',
    ];

    protected $casts = [
        'date_naissance' => 'date:Y-m-d',
    ];

    public function passportInfo(): HasOne
    {
        return $this->hasOne(PassportInfo::class);
    }

    public function reservations(): HasMany
    {
        return $this->hasMany(Reservation::class);
    }

    public function alerts(): HasMany
    {
        return $this->hasMany(Alert::class);
    }

    public function relationshipsAsA()
    {
        return $this->hasMany(Relationship::class, 'pilgrim_a_id');
    }

    public function relationshipsAsB()
    {
        return $this->hasMany(Relationship::class, 'pilgrim_b_id');
    }

    public function getFullNameAttribute(): string
    {
        return "{$this->prenom_francais} {$this->nom_francais}";
    }
}
