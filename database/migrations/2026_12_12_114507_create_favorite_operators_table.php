<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
public function up(): void
{
    Schema::create('favorite_operators', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->string('operator_class')->nullable();   // Sniper, Caster, dst.
        $table->unsignedTinyInteger('rarity')->default(6); // 1 sampai 6 bintang
        $table->string('tagline')->nullable();          // VARCHAR, satu kalimat
        $table->text('description')->nullable();        // TEXT, paragraf
        $table->string('image')->nullable();
        $table->unsignedInteger('sort_order')->default(0);
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('favorite_operators');
    }
};
