<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PackageResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'type_pack' => $this->type_pack,
            'category' => $this->category,
            'programme' => $this->programme,
            'agent_id' => $this->agent_id,
            'agent' => new AgentResource($this->whenLoaded('agent')),
            'event_id' => $this->event_id,
            'event' => new EventResource($this->whenLoaded('event')),
            'packageHotels' => $this->whenLoaded('packageHotels'),
            'packageTransports' => $this->whenLoaded('packageTransports'),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
