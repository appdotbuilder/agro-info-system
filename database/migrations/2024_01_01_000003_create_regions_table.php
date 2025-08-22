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
        Schema::create('regions', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Region name');
            $table->text('description')->nullable()->comment('Region description');
            $table->decimal('latitude', 10, 8)->comment('Region center latitude');
            $table->decimal('longitude', 11, 8)->comment('Region center longitude');
            $table->json('boundaries')->nullable()->comment('GeoJSON polygon boundaries');
            $table->string('climate_zone')->comment('Climate classification');
            $table->decimal('avg_rainfall', 8, 2)->nullable()->comment('Average annual rainfall in mm');
            $table->decimal('avg_temperature', 5, 2)->nullable()->comment('Average temperature in Celsius');
            $table->decimal('soil_ph_min', 4, 2)->nullable()->comment('Minimum soil pH');
            $table->decimal('soil_ph_max', 4, 2)->nullable()->comment('Maximum soil pH');
            $table->string('soil_type')->nullable()->comment('Primary soil type');
            $table->timestamps();
            
            $table->index(['latitude', 'longitude']);
            $table->index('climate_zone');
            $table->index('name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('regions');
    }
};