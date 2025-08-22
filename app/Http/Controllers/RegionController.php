<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Region;
use Inertia\Inertia;

class RegionController extends Controller
{
    /**
     * Display a listing of regions with environmental data.
     */
    public function index()
    {
        $regions = Region::with(['recommendations.commodity'])
            ->get()
            ->map(function ($region) {
                return [
                    'id' => $region->id,
                    'name' => $region->name,
                    'description' => $region->description,
                    'latitude' => $region->latitude,
                    'longitude' => $region->longitude,
                    'boundaries' => $region->boundaries,
                    'climate_zone' => $region->climate_zone,
                    'avg_rainfall' => $region->avg_rainfall,
                    'avg_temperature' => $region->avg_temperature,
                    'soil_ph_min' => $region->soil_ph_min,
                    'soil_ph_max' => $region->soil_ph_max,
                    'soil_type' => $region->soil_type,
                    'recommendations_count' => $region->recommendations->count(),
                ];
            });

        return Inertia::render('regions/index', [
            'regions' => $regions
        ]);
    }

    /**
     * Display the specified region with detailed environmental data.
     */
    public function show(Region $region)
    {
        $region->load(['recommendations.commodity']);

        $recommendations = $region->recommendations->map(function ($rec) {
            return [
                'commodity' => [
                    'id' => $rec->commodity->id,
                    'name' => $rec->commodity->name,
                    'category' => $rec->commodity->category,
                    'image_url' => $rec->commodity->image_url,
                ],
                'suitability_score' => $rec->suitability_score,
                'planting_season' => $rec->planting_season,
                'regional_notes' => $rec->regional_notes,
                'expected_yield' => $rec->expected_yield,
                'yield_unit' => $rec->yield_unit,
            ];
        });

        return Inertia::render('regions/show', [
            'region' => $region,
            'recommendations' => $recommendations
        ]);
    }
}