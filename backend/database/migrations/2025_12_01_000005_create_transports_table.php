<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transports', function (Blueprint $table) {
            $table->id();
            $table->string('type');
            $table->string('provider');
            $table->string('depart_city');
            $table->string('arrive_city');
            $table->dateTime('depart_date');
            $table->dateTime('arrive_date');
            $table->enum('status', ['Available', 'Booked', 'Cancelled'])->default('Available');
            $table->string('reference')->unique();
            $table->decimal('price', 10, 2);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transports');
    }
};
