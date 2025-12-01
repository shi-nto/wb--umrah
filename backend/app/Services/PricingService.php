<?php

namespace App\Services;

use App\Models\Package;
use App\Models\Room;
use App\Models\Transport;
use App\Models\PackageHotel;

class PricingService
{
    /**
     * Calculate total package cost
     */
    public function calculatePackagePrice(Package $package, int $nights = 1, ?int $numberOfPilgrims = 1): float
    {
        $totalPrice = 0;

        // Add hotel costs
        $hotels = $package->packageHotels()->get();
        foreach ($hotels as $packageHotel) {
            $roomPrice = $packageHotel->hotel->rooms()
                ->average('price_per_night') ?? 100;
            
            $totalPrice += ($roomPrice * $packageHotel->nights * $numberOfPilgrims);
        }

        // Add transport costs
        $transports = $package->packageTransports()
            ->with('transport')
            ->get();
        
        foreach ($transports as $packageTransport) {
            $totalPrice += ($packageTransport->transport->price * $numberOfPilgrims);
        }

        return floatval($totalPrice);
    }

    /**
     * Calculate room cost with nights
     */
    public function calculateRoomCost(Room $room, int $nights, int $persons = 1): float
    {
        return floatval($room->price_per_night * $nights * $persons);
    }

    /**
     * Calculate transport cost
     */
    public function calculateTransportCost(Transport $transport, int $persons = 1): float
    {
        return floatval($transport->price * $persons);
    }

    /**
     * Apply discount to package
     */
    public function applyDiscount(float $originalPrice, float $discountPercent): float
    {
        $discount = ($originalPrice * $discountPercent) / 100;
        return floatval($originalPrice - $discount);
    }

    /**
     * Calculate group pricing
     */
    public function calculateGroupPrice(float $unitPrice, int $groupSize, float $groupDiscountPercent = 5): float
    {
        if ($groupSize < 10) {
            return floatval($unitPrice * $groupSize);
        }

        $totalPrice = $unitPrice * $groupSize;
        return $this->applyDiscount($totalPrice, $groupDiscountPercent);
    }
}
