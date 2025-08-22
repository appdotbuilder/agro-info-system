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
        Schema::create('commodities', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Commodity name');
            $table->string('scientific_name')->nullable()->comment('Scientific name');
            $table->text('description')->nullable()->comment('Commodity description');
            $table->string('category')->comment('Commodity category (grain, vegetable, fruit, etc.)');
            $table->string('image_url')->nullable()->comment('Commodity image URL');
            $table->integer('growing_season_days')->nullable()->comment('Days to maturity');
            $table->decimal('water_requirement', 8, 2)->nullable()->comment('Water requirement in mm');
            $table->decimal('ideal_temp_min', 5, 2)->nullable()->comment('Minimum ideal temperature');
            $table->decimal('ideal_temp_max', 5, 2)->nullable()->comment('Maximum ideal temperature');
            $table->decimal('ideal_ph_min', 4, 2)->nullable()->comment('Minimum ideal soil pH');
            $table->decimal('ideal_ph_max', 4, 2)->nullable()->comment('Maximum ideal soil pH');
            $table->timestamps();
            
            $table->index('category');
            $table->index('name');
            $table->index(['ideal_temp_min', 'ideal_temp_max']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('commodities');
    }
};