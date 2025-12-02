<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Resources\AlertResource;
use App\Models\Alert;
use Illuminate\Http\Request;

class AlertController extends Controller
{
    public function index(Request $request)
    {
        $alerts = Alert::with('pilgrim')
            ->when($request->pilgrim_id, fn ($q) => $q->where('pilgrim_id', $request->pilgrim_id))
            ->when($request->type, fn ($q) => $q->where('type', $request->type))
            ->paginate(15);

        return AlertResource::collection($alerts);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'pilgrim_id' => 'required|exists:pilgrims,id',
            'type' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        $alert = Alert::create($data);

        return new AlertResource($alert->load('pilgrim'));
    }

    public function show(Alert $alert)
    {
        $alert->load('pilgrim');
        return new AlertResource($alert);
    }

    public function update(Request $request, Alert $alert)
    {
        $data = $request->validate([
            'pilgrim_id' => 'sometimes|exists:pilgrims,id',
            'type' => 'sometimes|string|max:255',
            'message' => 'sometimes|string',
        ]);

        $alert->update($data);

        return new AlertResource($alert->load('pilgrim'));
    }

    public function destroy(Alert $alert)
    {
        $alert->delete();

        return response()->json(['message' => 'Alert deleted'], 200);
    }
}
