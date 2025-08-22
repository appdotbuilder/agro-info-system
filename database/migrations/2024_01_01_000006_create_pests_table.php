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
        Schema::create('pests', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Pest name');
            $table->string('scientific_name')->nullable()->comment('Scientific name');
            $table->enum('type', ['insect', 'disease', 'weed', 'nematode', 'bird', 'mammal'])->comment('Pest type');
            $table->text('description')->nullable()->comment('Pest description');
            $table->text('symptoms')->comment('Damage symptoms');
            $table->text('lifecycle')->nullable()->comment('Pest lifecycle information');
            $table->enum('severity', ['low', 'medium', 'high', 'critical'])->default('medium');
            $table->string('image_url')->nullable()->comment('Pest image URL');
            $table->json('host_crops')->comment('Affected crops JSON array');
            $table->text('prevention_methods')->nullable()->comment('Prevention strategies');
            $table->text('control_methods')->comment('Control measures');
            $table->text('organic_control')->nullable()->comment('Organic control methods');
            $table->timestamps();
            
            $table->index('type');
            $table->index('severity');
            $table->index('name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pests');
    }
};