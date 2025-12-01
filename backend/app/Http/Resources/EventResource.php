<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EventResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'code' => $this->code,
            'name' => $this->name,
            'date' => $this->date?->format('Y-m-d'),
            'location' => $this->location,
            'depart_date' => $this->depart_date?->format('Y-m-d'),
            'return_date' => $this->return_date?->format('Y-m-d'),
            'depart_city' => $this->depart_city,
            'destinations' => $this->destinations,
            'description' => $this->description,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
