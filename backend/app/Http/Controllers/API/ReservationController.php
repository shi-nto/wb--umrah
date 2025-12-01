<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReservationRequest;
use App\Http\Resources\ReservationResource;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    public function index(Request $request)
    {
        $reservations = Reservation::with(['pilgrim', 'package', 'room'])
            ->when(
                $request->pilgrim_id,
                fn ($q) => $q->where('pilgrim_id', $request->pilgrim_id)
            )
            ->when(
                $request->package_id,
                fn ($q) => $q->where('package_id', $request->package_id)
            )
            ->paginate(15);

        return ReservationResource::collection($reservations);
    }

    public function store(StoreReservationRequest $request): JsonResponse
    {
        $reservation = Reservation::create($request->validated());

        return response()->json([
            'message' => 'Reservation created successfully',
            'data' => new ReservationResource($reservation),
        ], 201);
    }

    public function show(Reservation $reservation): JsonResponse
    {
        $reservation->load(['pilgrim', 'package', 'room']);
        return response()->json([
            'data' => new ReservationResource($reservation),
        ]);
    }

    public function update(StoreReservationRequest $request, Reservation $reservation): JsonResponse
    {
        $reservation->update($request->validated());

        return response()->json([
            'message' => 'Reservation updated successfully',
            'data' => new ReservationResource($reservation),
        ]);
    }

    public function destroy(Reservation $reservation): JsonResponse
    {
        $reservation->delete();

        return response()->json(['message' => 'Reservation deleted successfully']);
    }
}
