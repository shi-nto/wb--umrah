<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Hotel;

class HotelFactory extends Factory
{
    protected $model = Hotel::class;

    public function definition(): array
    {
        return [
            'nom' => $this->faker->company . ' Hotel',
            'ville' => $this->faker->city,
            'distance_masjid' => $this->faker->numberBetween(1, 10),
        ];
    }
}
