<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pilgrims', function (Blueprint $table) {
            $table->id();
            $table->enum('type_pilgrim', ['Nouveau', 'Expérimenté'])->default('Nouveau');
            $table->enum('sexe', ['Homme', 'Femme']);
            $table->string('nom_francais');
            $table->string('prenom_francais');
            $table->string('nom_arabe')->nullable();
            $table->string('prenom_arabe')->nullable();
            $table->date('date_naissance');
            $table->string('ville');
            $table->string('tel_1');
            $table->string('tel_2')->nullable();
            $table->string('type_diabete')->nullable();
            $table->text('commentaire')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pilgrims');
    }
};
