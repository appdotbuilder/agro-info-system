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
        Schema::create('varieties', function (Blueprint $table) {
            $table->id();
            $table->foreignId('commodity_id')->constrained()->onDelete('cascade');
            $table->string('name')->comment('Variety name');
            $table->text('description')->nullable()->comment('Variety description');
            $table->string('origin_country')->nullable()->comment('Country of origin');
            $table->integer('maturity_days')->nullable()->comment('Days to maturity');
            $table->enum('yield_potential', ['low', 'medium', 'high'])->default('medium');
            $table->enum('disease_resistance', ['low', 'medium', 'high'])->default('medium');
            $table->enum('pest_resistance', ['low', 'medium', 'high'])->default('medium');
            $table->enum('drought_tolerance', ['low', 'medium', 'high'])->default('medium');
            $table->enum('heat_tolerance', ['low', 'medium', 'high'])->default('medium');
            $table->json('special_traits')->nullable()->comment('Special characteristics JSON array');
            $table->text('growing_tips')->nullable()->comment('Growing recommendations');
            $table->timestamps();
            
            $table->index('commodity_id');
            $table->index('name');
            $table->index(['yield_potential', 'disease_resistance']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('varieties');
    }
};