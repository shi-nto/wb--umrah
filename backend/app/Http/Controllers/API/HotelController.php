<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Hotel;
use Illuminate\Http\Request;

class HotelController extends Controller
{
    public function index(Request $request)
    {
        $hotels = Hotel::when($request->search, fn ($q) => $q->where('nom', 'like', "%{$request->search}%"))
            ->paginate(15);

        return response()->json($hotels);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nom' => 'required|string|max:255',
            'ville' => 'required|string|max:255',
            'distance_masjid' => 'required|integer|min:0',
        ]);

        $hotel = Hotel::create($data);

        return response()->json($hotel, 201);
    }

    public function show(Hotel $hotel)
    {
        return response()->json($hotel->load('rooms'));
    }

    public function update(Request $request, Hotel $hotel)
    {
        $data = $request->validate([
            'nom' => 'sometimes|required|string|max:255',
            'ville' => 'sometimes|required|string|max:255',
            'distance_masjid' => 'sometimes|required|integer|min:0',
        ]);

        $hotel->update($data);

        return response()->json($hotel);
    }

    public function destroy(Hotel $hotel)
    {
        $hotel->delete();

        return response()->json(['message' => 'Hotel deleted'], 200);
    }
}
