<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Relationship;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class RelationshipController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Relationship::with(['pilgrimA', 'pilgrimB']);

        if ($request->has('pilgrim_id')) {
            $pilgrimId = $request->input('pilgrim_id');
            $query->where('pilgrim_a_id', $pilgrimId)->orWhere('pilgrim_b_id', $pilgrimId);
        }

        $relationships = $query->paginate(15);

        return response()->json($relationships);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'pilgrim_a_id' => 'required|exists:pilgrims,id',
            'pilgrim_b_id' => 'required|exists:pilgrims,id|different:pilgrim_a_id',
            'relation_type' => 'required|string|max:255',
        ]);

        // Check if relationship already exists (bidirectional)
        $existing = Relationship::where(function ($query) use ($validated) {
            $query->where('pilgrim_a_id', $validated['pilgrim_a_id'])
                  ->where('pilgrim_b_id', $validated['pilgrim_b_id']);
        })->orWhere(function ($query) use ($validated) {
            $query->where('pilgrim_a_id', $validated['pilgrim_b_id'])
                  ->where('pilgrim_b_id', $validated['pilgrim_a_id']);
        })->first();

        if ($existing) {
            return response()->json(['message' => 'Relationship already exists'], 422);
        }

        $relationship = Relationship::create($validated);

        return response()->json($relationship->load(['pilgrimA', 'pilgrimB']), 201);
    }

    public function show(Relationship $relationship): JsonResponse
    {
        return response()->json($relationship->load(['pilgrimA', 'pilgrimB']));
    }

    public function update(Request $request, Relationship $relationship): JsonResponse
    {
        $validated = $request->validate([
            'pilgrim_a_id' => 'sometimes|exists:pilgrims,id',
            'pilgrim_b_id' => 'sometimes|exists:pilgrims,id|different:pilgrim_a_id',
            'relation_type' => 'sometimes|string|max:255',
        ]);

        $relationship->update($validated);

        return response()->json($relationship->load(['pilgrimA', 'pilgrimB']));
    }

    public function destroy(Relationship $relationship): JsonResponse
    {
        $relationship->delete();

        return response()->json(['message' => 'Relationship deleted successfully']);
    }
}