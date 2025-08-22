<?php

namespace Database\Seeders;

use App\Models\Commodity;
use Illuminate\Database\Seeder;

class CommoditySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $commodities = [
            [
                'name' => 'Corn',
                'scientific_name' => 'Zea mays',
                'description' => 'A cereal grain that is widely cultivated for food, animal feed, and industrial purposes.',
                'category' => 'grain',
                'image_url' => '/images/commodities/corn.jpg',
                'growing_season_days' => 90,
                'water_requirement' => 600.0,
                'ideal_temp_min' => 16.0,
                'ideal_temp_max' => 30.0,
                'ideal_ph_min' => 6.0,
                'ideal_ph_max' => 7.5,
            ],
            [
                'name' => 'Tomato',
                'scientific_name' => 'Solanum lycopersicum',
                'description' => 'Popular fruit vegetable used worldwide in cooking and fresh consumption.',
                'category' => 'vegetable',
                'image_url' => '/images/commodities/tomato.jpg',
                'growing_season_days' => 75,
                'water_requirement' => 400.0,
                'ideal_temp_min' => 18.0,
                'ideal_temp_max' => 25.0,
                'ideal_ph_min' => 6.0,
                'ideal_ph_max' => 7.0,
            ],
            [
                'name' => 'Wheat',
                'scientific_name' => 'Triticum aestivum',
                'description' => 'A staple cereal grain used to make flour for bread, pasta, and other food products.',
                'category' => 'grain',
                'image_url' => '/images/commodities/wheat.jpg',
                'growing_season_days' => 120,
                'water_requirement' => 450.0,
                'ideal_temp_min' => 12.0,
                'ideal_temp_max' => 22.0,
                'ideal_ph_min' => 6.0,
                'ideal_ph_max' => 7.5,
            ],
            [
                'name' => 'Soybean',
                'scientific_name' => 'Glycine max',
                'description' => 'Protein-rich legume used for oil production, animal feed, and human consumption.',
                'category' => 'legume',
                'image_url' => '/images/commodities/soybean.jpg',
                'growing_season_days' => 100,
                'water_requirement' => 500.0,
                'ideal_temp_min' => 20.0,
                'ideal_temp_max' => 30.0,
                'ideal_ph_min' => 6.0,
                'ideal_ph_max' => 7.0,
            ],
            [
                'name' => 'Potato',
                'scientific_name' => 'Solanum tuberosum',
                'description' => 'Starchy tuber crop that is a staple food in many parts of the world.',
                'category' => 'root',
                'image_url' => '/images/commodities/potato.jpg',
                'growing_season_days' => 80,
                'water_requirement' => 350.0,
                'ideal_temp_min' => 15.0,
                'ideal_temp_max' => 20.0,
                'ideal_ph_min' => 5.5,
                'ideal_ph_max' => 6.5,
            ],
            [
                'name' => 'Rice',
                'scientific_name' => 'Oryza sativa',
                'description' => 'The staple food for over half of the world\'s population, primarily grown in flooded fields.',
                'category' => 'grain',
                'image_url' => '/images/commodities/rice.jpg',
                'growing_season_days' => 110,
                'water_requirement' => 1200.0,
                'ideal_temp_min' => 20.0,
                'ideal_temp_max' => 35.0,
                'ideal_ph_min' => 5.5,
                'ideal_ph_max' => 7.0,
            ],
        ];

        foreach ($commodities as $commodityData) {
            Commodity::create($commodityData);
        }
    }
}