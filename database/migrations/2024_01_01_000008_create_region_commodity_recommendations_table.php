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
        Schema::create('region_commodity_recommendations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('region_id')->constrained()->onDelete('cascade');
            $table->foreignId('commodity_id')->constrained()->onDelete('cascade');
            $table->enum('suitability_score', ['poor', 'fair', 'good', 'excellent'])->comment('Suitability rating');
            $table->string('planting_season')->comment('Recommended planting time');
            $table->text('regional_notes')->nullable()->comment('Region-specific growing notes');
            $table->decimal('expected_yield', 8, 2)->nullable()->comment('Expected yield per hectare');
            $table->string('yield_unit')->nullable()->comment('Yield measurement unit');
            $table->timestamps();
            
            $table->unique(['region_id', 'commodity_id']);
            $table->index('suitability_score');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('region_commodity_recommendations');
    }
};