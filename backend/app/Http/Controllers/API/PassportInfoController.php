<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\PassportInfo;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class PassportInfoController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = PassportInfo::with('pilgrim');

        if ($request->has('pilgrim_id')) {
            $query->where('pilgrim_id', $request->input('pilgrim_id'));
        }

        $passports = $query->paginate(15);
        $array = $passports->toArray();

        return response()->json([
            'data' => $array['data'],
            'links' => [
                'first' => $passports->url(1),
                'last' => $passports->url($passports->lastPage()),
                'prev' => $passports->previousPageUrl(),
                'next' => $passports->nextPageUrl(),
            ],
            'meta' => [
                'current_page' => $array['current_page'],
                'from' => $array['from'],
                'last_page' => $array['last_page'],
                'path' => $array['path'],
                'per_page' => $array['per_page'],
                'to' => $array['to'],
                'total' => $array['total'],
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'pilgrim_id' => 'required|exists:pilgrims,id',
            'numero_passeport' => 'required|string|unique:passport_infos,numero_passeport|max:255',
            'date_delivrance' => 'required|date',
            'date_expiration' => 'required|date',
        ]);

        $passportInfo = PassportInfo::create($validated);

        return response()->json([
            'data' => $passportInfo->load('pilgrim')
        ], 201);
    }

    public function show(PassportInfo $passportInfo): JsonResponse
    {
        return response()->json([
            'data' => $passportInfo->load('pilgrim')
        ]);
    }

    public function update(Request $request, PassportInfo $passportInfo): JsonResponse
    {
        $validated = $request->validate([
            'numero_passeport' => 'sometimes|string|unique:passport_infos,numero_passeport,' . $passportInfo->id . '|max:255',
            'date_delivrance' => 'required|date',
            'date_expiration' => 'required|date',
        ]);

        $passportInfo->update($validated);

        return response()->json([
            'data' => $passportInfo->load('pilgrim')
        ]);
    }

    public function destroy(PassportInfo $passportInfo): JsonResponse
    {
        $passportInfo->forceDelete();

        return response()->json([
            'message' => 'Passport info deleted successfully'
        ]);
    }
}
