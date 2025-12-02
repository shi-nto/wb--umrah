<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePilgrimRequest;
use App\Http\Resources\PilgrimResource;
use App\Models\Pilgrim;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class PilgrimController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $pilgrims = Pilgrim::with(['passportInfo'])
            ->when(
                $request->search,
                fn ($q) => $q->where('nom_francais', 'like', "%{$request->search}%")
                            ->orWhere('prenom_francais', 'like', "%{$request->search}%")
            )
            ->when(
                $request->type_pilgrim,
                fn ($q) => $q->where('type_pilgrim', $request->type_pilgrim)
            )
            ->paginate(15);

        return PilgrimResource::collection($pilgrims);
    }

    public function store(StorePilgrimRequest $request): JsonResponse
    {
        $pilgrim = Pilgrim::create($request->validated());

        return response()->json([
            'message' => 'Pilgrim created successfully',
            'data' => new PilgrimResource($pilgrim),
        ], 201);
    }

    public function show(Pilgrim $pilgrim): JsonResponse
    {
        $pilgrim->load(['passportInfo']);
        return response()->json([
            'data' => new PilgrimResource($pilgrim),
        ]);
    }

    public function update(StorePilgrimRequest $request, Pilgrim $pilgrim): JsonResponse
    {
        $pilgrim->update($request->validated());

        return response()->json([
            'message' => 'Pilgrim updated successfully',
            'data' => new PilgrimResource($pilgrim),
        ]);
    }

    public function destroy(Pilgrim $pilgrim): JsonResponse
    {
        $pilgrim->delete();

        return response()->json(['message' => 'Pilgrim deleted successfully']);
    }
}
