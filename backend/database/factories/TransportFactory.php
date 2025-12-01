<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Transport;

class TransportFactory extends Factory
{
    protected $model = Transport::class;

    public function definition(): array
    {
        return [
            'type' => $this->faker->randomElement(['Bus', 'Car', 'Van', 'Minibus']),
            'provider' => $this->faker->company,
            'depart_city' => $this->faker->city,
            'arrive_city' => $this->faker->city,
            'depart_date' => $this->faker->dateTimeBetween('+1 day', '+30 days'),
            'arrive_date' => $this->faker->dateTimeBetween('+31 days', '+60 days'),
            'status' => $this->faker->randomElement(['Available', 'Booked', 'Cancelled']),
            'reference' => $this->faker->unique()->bothify('TR-####'),
            'price' => $this->faker->randomFloat(2, 50, 500),
        ];
    }
}
