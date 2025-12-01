<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Room;
use Illuminate\Http\Request;

class RoomController extends Controller
{
    public function index(Request $request)
    {
        $rooms = Room::when($request->hotel_id, fn ($q) => $q->where('hotel_id', $request->hotel_id))
            ->with('hotel')
            ->paginate(15);

        return response()->json($rooms);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'hotel_id' => 'required|exists:hotels,id',
            'type' => 'required|string|max:255',
            'capacity' => 'required|integer|min:1',
            'price_per_night' => 'required|numeric|min:0',
        ]);

        $room = Room::create($data);

        return response()->json($room, 201);
    }

    public function show(Room $room)
    {
        return response()->json($room->load('hotel'));
    }

    public function update(Request $request, Room $room)
    {
        $data = $request->validate([
            'type' => 'sometimes|required|string|max:255',
            'capacity' => 'sometimes|required|integer|min:1',
            'price_per_night' => 'sometimes|required|numeric|min:0',
        ]);

        $room->update($data);

        return response()->json($room);
    }

    public function destroy(Room $room)
    {
        $room->delete();

        return response()->json(['message' => 'Room deleted'], 200);
    }
}
