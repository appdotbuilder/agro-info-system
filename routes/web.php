<?php

use App\Http\Controllers\RegionController;
use App\Http\Controllers\VarietyController;
use App\Http\Controllers\PestController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

// Agricultural Information System Routes
Route::controller(RegionController::class)->group(function () {
    Route::get('/regions', 'index')->name('regions.index');
    Route::get('/regions/{region}', 'show')->name('regions.show');
});

Route::controller(VarietyController::class)->group(function () {
    Route::get('/varieties', 'index')->name('varieties.index');
    Route::get('/varieties/{variety}', 'show')->name('varieties.show');
});

Route::controller(PestController::class)->group(function () {
    Route::get('/pest-detection', 'index')->name('pest-detection.index');
    Route::post('/pest-detection', 'store')->name('pest-detection.store');
    Route::get('/pest-detection/{pest}', 'show')->name('pest-detection.show');
});

// API route for pest search
Route::post('/api/pest-detection/search', \App\Http\Controllers\Api\PestSearchController::class)->name('pest-detection.search');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
