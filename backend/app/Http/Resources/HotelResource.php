<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class HotelResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nom' => $this->nom,
            'ville' => $this->ville,
            'distance_masjid' => $this->distance_masjid,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
