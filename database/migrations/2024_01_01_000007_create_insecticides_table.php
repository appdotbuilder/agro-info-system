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
        Schema::create('insecticides', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Insecticide name');
            $table->string('active_ingredient')->comment('Active ingredient');
            $table->enum('type', ['insecticide', 'fungicide', 'herbicide', 'nematicide', 'biological'])->comment('Type of pesticide');
            $table->string('brand')->nullable()->comment('Brand name');
            $table->text('description')->nullable()->comment('Product description');
            $table->string('application_method')->comment('How to apply (spray, granules, etc.)');
            $table->string('dosage_rate')->comment('Recommended dosage');
            $table->integer('preharvest_interval')->nullable()->comment('Days before harvest');
            $table->enum('toxicity_level', ['low', 'medium', 'high'])->default('medium');
            $table->text('safety_precautions')->comment('Safety guidelines');
            $table->json('target_pests')->comment('Target pests JSON array');
            $table->timestamps();
            
            $table->index('type');
            $table->index('active_ingredient');
            $table->index('toxicity_level');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('insecticides');
    }
};