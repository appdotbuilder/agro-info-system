<?php

namespace Database\Seeders;

use App\Models\RegionCommodityRecommendation;
use App\Models\Region;
use App\Models\Commodity;
use Illuminate\Database\Seeder;

class RegionCommodityRecommendationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get regions and commodities
        $centralValley = Region::where('name', 'Central Valley')->first();
        $cornBelt = Region::where('name', 'Midwest Corn Belt')->first();
        $coastalPlain = Region::where('name', 'Southeast Coastal Plain')->first();
        $greatPlains = Region::where('name', 'Great Plains')->first();

        $corn = Commodity::where('name', 'Corn')->first();
        $tomato = Commodity::where('name', 'Tomato')->first();
        $wheat = Commodity::where('name', 'Wheat')->first();
        $soybean = Commodity::where('name', 'Soybean')->first();
        $potato = Commodity::where('name', 'Potato')->first();
        $rice = Commodity::where('name', 'Rice')->first();

        $recommendations = [
            // Central Valley recommendations
            [
                'region_id' => $centralValley->id,
                'commodity_id' => $tomato->id,
                'suitability_score' => 'excellent',
                'planting_season' => 'Spring (March-May)',
                'regional_notes' => 'Ideal climate for tomato production with low disease pressure.',
                'expected_yield' => 85.0,
                'yield_unit' => 'tons/hectare',
            ],
            [
                'region_id' => $centralValley->id,
                'commodity_id' => $corn->id,
                'suitability_score' => 'good',
                'planting_season' => 'Spring (April-May)',
                'regional_notes' => 'Good yields with proper irrigation management.',
                'expected_yield' => 12.5,
                'yield_unit' => 'tons/hectare',
            ],

            // Midwest Corn Belt recommendations
            [
                'region_id' => $cornBelt->id,
                'commodity_id' => $corn->id,
                'suitability_score' => 'excellent',
                'planting_season' => 'Spring (April-June)',
                'regional_notes' => 'Prime corn growing region with ideal soil and climate conditions.',
                'expected_yield' => 15.2,
                'yield_unit' => 'tons/hectare',
            ],
            [
                'region_id' => $cornBelt->id,
                'commodity_id' => $soybean->id,
                'suitability_score' => 'excellent',
                'planting_season' => 'Spring (May-June)',
                'regional_notes' => 'Excellent for corn-soybean rotation systems.',
                'expected_yield' => 4.2,
                'yield_unit' => 'tons/hectare',
            ],

            // Southeast Coastal Plain recommendations
            [
                'region_id' => $coastalPlain->id,
                'commodity_id' => $rice->id,
                'suitability_score' => 'excellent',
                'planting_season' => 'Spring (March-May)',
                'regional_notes' => 'High humidity and water availability ideal for rice production.',
                'expected_yield' => 8.5,
                'yield_unit' => 'tons/hectare',
            ],
            [
                'region_id' => $coastalPlain->id,
                'commodity_id' => $potato->id,
                'suitability_score' => 'fair',
                'planting_season' => 'Fall-Winter (October-February)',
                'regional_notes' => 'Growing season limited to cooler months due to heat sensitivity.',
                'expected_yield' => 25.0,
                'yield_unit' => 'tons/hectare',
            ],

            // Great Plains recommendations
            [
                'region_id' => $greatPlains->id,
                'commodity_id' => $wheat->id,
                'suitability_score' => 'excellent',
                'planting_season' => 'Fall (September-October)',
                'regional_notes' => 'Primary wheat production region with adapted varieties.',
                'expected_yield' => 3.8,
                'yield_unit' => 'tons/hectare',
            ],
            [
                'region_id' => $greatPlains->id,
                'commodity_id' => $corn->id,
                'suitability_score' => 'good',
                'planting_season' => 'Spring (April-May)',
                'regional_notes' => 'Irrigation required for optimal yields in semi-arid climate.',
                'expected_yield' => 9.5,
                'yield_unit' => 'tons/hectare',
            ],
        ];

        foreach ($recommendations as $recommendationData) {
            RegionCommodityRecommendation::create($recommendationData);
        }
    }
}