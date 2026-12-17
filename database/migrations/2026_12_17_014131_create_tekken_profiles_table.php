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
    Schema::create('tekken_profiles', function (Blueprint $table) {
        $table->id();
        $table->string('tekken_id', 20)->nullable();
        $table->string('display_name')->nullable();
        $table->string('main_character')->nullable();
        $table->string('secondary_character')->nullable();
        $table->string('rank_name')->nullable();          
        $table->unsignedInteger('tekken_prowess')->nullable();
        $table->string('region')->nullable();
        $table->text('notes')->nullable();
        $table->json('battles')->nullable();              
        $table->timestamp('synced_at')->nullable();       
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tekken_profiles');
    }
};
