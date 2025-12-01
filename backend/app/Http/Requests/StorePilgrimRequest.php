<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePilgrimRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'type_pilgrim' => 'required|in:Nouveau,Expérimenté',
            'sexe' => 'required|in:Homme,Femme',
            'nom_francais' => 'required|string|max:255',
            'prenom_francais' => 'required|string|max:255',
            'nom_arabe' => 'nullable|string|max:255',
            'prenom_arabe' => 'nullable|string|max:255',
            'date_naissance' => 'required|date|before:today',
            'ville' => 'required|string|max:255',
            'tel_1' => 'required|string|max:20',
            'tel_2' => 'nullable|string|max:20',
            'type_diabete' => 'nullable|string|max:100',
            'commentaire' => 'nullable|string',
        ];
    }
}
