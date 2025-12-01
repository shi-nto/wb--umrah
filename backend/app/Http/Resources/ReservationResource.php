<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ReservationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'pilgrim_id' => $this->pilgrim_id,
            'pilgrim' => new PilgrimResource($this->whenLoaded('pilgrim')),
            'package_id' => $this->package_id,
            'package' => new PackageResource($this->whenLoaded('package')),
            'room_id' => $this->room_id,
            'room' => new RoomResource($this->whenLoaded('room')),
            'total_prix' => $this->total_prix,
            'montant_paye' => $this->montant_paye,
            'remaining_balance' => $this->remaining_balance,
            'selectionne' => $this->selectionne,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
