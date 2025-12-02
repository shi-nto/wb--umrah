<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreReservationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'pilgrim_id' => 'required|exists:pilgrims,id',
            'package_id' => 'required|exists:packages,id',
            'room_id' => 'required|exists:rooms,id',
            'total_prix' => 'required|numeric|min:0',
            'montant_paye' => 'required|numeric|min:0',
            'remaining_balance' => 'nullable|numeric',
            'selectionne' => 'boolean',
        ];
    }
}
