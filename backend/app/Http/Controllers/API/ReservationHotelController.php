<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Models\Hotel;
use Illuminate\Http\Request;

class ReservationHotelController extends Controller
{
    /**
     * Get all hotels for a reservation
     */
    public function index($reservationId)
    {
        $reservation = Reservation::findOrFail($reservationId);
        $hotels = $reservation->hotels()->get();
        return response()->json(['data' => $hotels]);
    }

    /**
     * Add a hotel to a reservation
     */
    public function store(Request $request, $reservationId)
    {
        $reservation = Reservation::findOrFail($reservationId);
        $validated = $request->validate(['hotel_id' => 'required|exists:hotels,id']);
        
        // Attach the hotel if not already attached
        if (!$reservation->hotels()->where('hotel_id', $validated['hotel_id'])->exists()) {
            $reservation->hotels()->attach($validated['hotel_id']);
        }
        
        return response()->json(['data' => $reservation->hotels()->get()], 201);
    }

    /**
     * Delete all hotels for a reservation
     */
    public function destroy($reservationId)
    {
        $reservation = Reservation::findOrFail($reservationId);
        $reservation->hotels()->detach();
        return response()->json(null, 204);
    }
}