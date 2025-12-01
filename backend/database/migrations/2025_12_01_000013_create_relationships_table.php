<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('relationships', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pilgrim_a_id')->constrained('pilgrims')->cascadeOnDelete();
            $table->foreignId('pilgrim_b_id')->constrained('pilgrims')->cascadeOnDelete();
            $table->string('relation_type');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('relationships');
    }
};
