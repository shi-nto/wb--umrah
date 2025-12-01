<?php

namespace App\Services;

use App\Models\Reservation;
use App\Models\Package;
use App\Models\Pilgrim;
use App\Models\Room;
use Illuminate\Database\Eloquent\Collection;

class ReservationService
{
    /**
     * Create a new reservation with validations
     */
    public function createReservation(array $data): Reservation
    {
        // Validate room availability
        $this->validateRoomAvailability($data['room_id'], $data['package_id']);

        // Validate total price
        $this->validatePrice($data['total_prix'], $data['montant_paye']);

        return Reservation::create($data);
    }

    /**
     * Calculate remaining balance for a reservation
     */
    public function calculateRemainingBalance(Reservation $reservation): float
    {
        return floatval($reservation->total_prix - $reservation->montant_paye);
    }

    /**
     * Process payment for reservation
     */
    public function processPayment(Reservation $reservation, float $amount): Reservation
    {
        $newTotal = $reservation->montant_paye + $amount;

        if ($newTotal > $reservation->total_prix) {
            throw new \Exception('Payment exceeds total price');
        }

        $reservation->update(['montant_paye' => $newTotal]);

        return $reservation;
    }

    /**
     * Get all reservations for a pilgrim
     */
    public function getPilgrimReservations(int $pilgrimId): Collection
    {
        return Reservation::where('pilgrim_id', $pilgrimId)
            ->with(['package', 'room.hotel'])
            ->get();
    }

    /**
     * Validate room availability
     */
    private function validateRoomAvailability(int $roomId, int $packageId): void
    {
        $room = Room::findOrFail($roomId);
        $package = Package::findOrFail($packageId);

        // Add your custom validation logic here
    }

    /**
     * Validate price logic
     */
    private function validatePrice(float $total, float $paid): void
    {
        if ($paid > $total) {
            throw new \Exception('Amount paid cannot exceed total price');
        }

        if ($total < 0 || $paid < 0) {
            throw new \Exception('Prices must be positive');
        }
    }
}
