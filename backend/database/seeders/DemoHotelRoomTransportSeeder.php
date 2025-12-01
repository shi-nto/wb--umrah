<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Hotel;
use App\Models\Room;
use App\Models\Transport;

class DemoHotelRoomTransportSeeder extends Seeder
{
    public function run(): void
    {
        // Create 10 hotels
        $hotels = Hotel::factory(10)->create();

        foreach ($hotels as $hotel) {
            // For each hotel, create a random number of rooms (5-20)
            $roomCount = rand(5, 20);
            Room::factory($roomCount)->create([
                'hotel_id' => $hotel->id,
            ]);
        }

        // Create 10 transports
        Transport::factory(10)->create();
    }
}
