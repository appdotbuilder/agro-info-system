<?php

namespace Database\Seeders;

use App\Models\Region;
use Illuminate\Database\Seeder;

class RegionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $regions = [
            [
                'name' => 'Central Valley',
                'description' => 'Fertile agricultural region with Mediterranean climate, ideal for diverse crop production.',
                'latitude' => 36.7783,
                'longitude' => -119.4179,
                'boundaries' => json_encode([
                    'type' => 'Polygon',
                    'coordinates' => [[[36.5, -119.8], [37.0, -119.8], [37.0, -119.0], [36.5, -119.0], [36.5, -119.8]]]
                ]),
                'climate_zone' => 'Mediterranean',
                'avg_rainfall' => 350.5,
                'avg_temperature' => 18.2,
                'soil_ph_min' => 6.5,
                'soil_ph_max' => 7.8,
                'soil_type' => 'Alluvial',
            ],
            [
                'name' => 'Midwest Corn Belt',
                'description' => 'Premier corn and soybean growing region with rich prairie soils.',
                'latitude' => 41.5868,
                'longitude' => -93.6250,
                'boundaries' => json_encode([
                    'type' => 'Polygon',
                    'coordinates' => [[[41.0, -94.0], [42.0, -94.0], [42.0, -93.0], [41.0, -93.0], [41.0, -94.0]]]
                ]),
                'climate_zone' => 'Continental',
                'avg_rainfall' => 890.0,
                'avg_temperature' => 10.5,
                'soil_ph_min' => 6.0,
                'soil_ph_max' => 7.5,
                'soil_type' => 'Mollisol',
            ],
            [
                'name' => 'Southeast Coastal Plain',
                'description' => 'Humid subtropical region suitable for cotton, peanuts, and vegetables.',
                'latitude' => 32.1656,
                'longitude' => -82.9001,
                'boundaries' => json_encode([
                    'type' => 'Polygon',
                    'coordinates' => [[[31.8, -83.2], [32.5, -83.2], [32.5, -82.6], [31.8, -82.6], [31.8, -83.2]]]
                ]),
                'climate_zone' => 'Subtropical',
                'avg_rainfall' => 1200.0,
                'avg_temperature' => 19.8,
                'soil_ph_min' => 5.5,
                'soil_ph_max' => 6.8,
                'soil_type' => 'Ultisol',
            ],
            [
                'name' => 'Great Plains',
                'description' => 'Semi-arid grassland region ideal for wheat and cattle ranching.',
                'latitude' => 39.8283,
                'longitude' => -98.5795,
                'boundaries' => json_encode([
                    'type' => 'Polygon',
                    'coordinates' => [[[39.0, -99.0], [40.5, -99.0], [40.5, -98.0], [39.0, -98.0], [39.0, -99.0]]]
                ]),
                'climate_zone' => 'Arid',
                'avg_rainfall' => 450.0,
                'avg_temperature' => 12.3,
                'soil_ph_min' => 7.0,
                'soil_ph_max' => 8.2,
                'soil_type' => 'Aridisol',
            ],
        ];

        foreach ($regions as $regionData) {
            Region::create($regionData);
        }
    }
}