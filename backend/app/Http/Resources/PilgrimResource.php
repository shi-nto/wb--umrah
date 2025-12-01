<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PilgrimResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'type_pilgrim' => $this->type_pilgrim,
            'sexe' => $this->sexe,
            'nom_francais' => $this->nom_francais,
            'prenom_francais' => $this->prenom_francais,
            'nom_arabe' => $this->nom_arabe,
            'prenom_arabe' => $this->prenom_arabe,
            'full_name' => $this->full_name,
            'date_naissance' => $this->date_naissance?->format('Y-m-d'),
            'ville' => $this->ville,
            'tel_1' => $this->tel_1,
            'tel_2' => $this->tel_2,
            'type_diabete' => $this->type_diabete,
            'commentaire' => $this->commentaire,
            'passportInfo' => $this->whenLoaded('passportInfo'),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
