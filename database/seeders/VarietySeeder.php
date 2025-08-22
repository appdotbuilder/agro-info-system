<?php

namespace Database\Seeders;

use App\Models\Variety;
use App\Models\Commodity;
use Illuminate\Database\Seeder;

class VarietySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get commodity IDs
        $corn = Commodity::where('name', 'Corn')->first();
        $tomato = Commodity::where('name', 'Tomato')->first();
        $wheat = Commodity::where('name', 'Wheat')->first();
        $soybean = Commodity::where('name', 'Soybean')->first();
        $potato = Commodity::where('name', 'Potato')->first();

        $varieties = [
            // Corn varieties
            [
                'commodity_id' => $corn->id,
                'name' => 'Golden Bantam',
                'description' => 'Classic sweet corn variety with excellent flavor and tenderness.',
                'origin_country' => 'United States',
                'maturity_days' => 75,
                'yield_potential' => 'medium',
                'disease_resistance' => 'medium',
                'pest_resistance' => 'low',
                'drought_tolerance' => 'medium',
                'heat_tolerance' => 'high',
                'special_traits' => json_encode(['sweet', 'yellow kernels', 'compact ears']),
                'growing_tips' => 'Plant after soil temperature reaches 60°F. Requires adequate moisture during silk and tasseling stages.',
            ],
            [
                'commodity_id' => $corn->id,
                'name' => 'Bt Hybrid 2345',
                'description' => 'Genetically modified corn with built-in insect resistance.',
                'origin_country' => 'United States',
                'maturity_days' => 95,
                'yield_potential' => 'high',
                'disease_resistance' => 'high',
                'pest_resistance' => 'high',
                'drought_tolerance' => 'high',
                'heat_tolerance' => 'high',
                'special_traits' => json_encode(['Bt protein', 'herbicide tolerant', 'high yield']),
                'growing_tips' => 'Excellent for areas with corn borer pressure. Follow refuge requirements.',
            ],

            // Tomato varieties
            [
                'commodity_id' => $tomato->id,
                'name' => 'Cherokee Purple',
                'description' => 'Heirloom variety with exceptional flavor and distinctive purple color.',
                'origin_country' => 'United States',
                'maturity_days' => 80,
                'yield_potential' => 'medium',
                'disease_resistance' => 'low',
                'pest_resistance' => 'low',
                'drought_tolerance' => 'medium',
                'heat_tolerance' => 'medium',
                'special_traits' => json_encode(['heirloom', 'purple color', 'exceptional flavor']),
                'growing_tips' => 'Requires staking. Best grown in areas with moderate disease pressure.',
            ],
            [
                'commodity_id' => $tomato->id,
                'name' => 'Iron Lady',
                'description' => 'Disease-resistant determinate variety ideal for commercial production.',
                'origin_country' => 'Netherlands',
                'maturity_days' => 70,
                'yield_potential' => 'high',
                'disease_resistance' => 'high',
                'pest_resistance' => 'medium',
                'drought_tolerance' => 'medium',
                'heat_tolerance' => 'high',
                'special_traits' => json_encode(['determinate', 'disease resistant', 'uniform fruit']),
                'growing_tips' => 'Excellent for processing. Resistant to fusarium wilt and verticillium wilt.',
            ],

            // Wheat varieties
            [
                'commodity_id' => $wheat->id,
                'name' => 'Hard Red Winter',
                'description' => 'High-protein wheat variety ideal for bread making.',
                'origin_country' => 'United States',
                'maturity_days' => 120,
                'yield_potential' => 'high',
                'disease_resistance' => 'medium',
                'pest_resistance' => 'medium',
                'drought_tolerance' => 'high',
                'heat_tolerance' => 'medium',
                'special_traits' => json_encode(['high protein', 'winter hardy', 'bread quality']),
                'growing_tips' => 'Plant in fall for spring harvest. Requires vernalization period.',
            ],

            // Soybean varieties
            [
                'commodity_id' => $soybean->id,
                'name' => 'Roundup Ready 2570',
                'description' => 'Herbicide-tolerant soybean variety with excellent yield potential.',
                'origin_country' => 'United States',
                'maturity_days' => 105,
                'yield_potential' => 'high',
                'disease_resistance' => 'high',
                'pest_resistance' => 'medium',
                'drought_tolerance' => 'medium',
                'heat_tolerance' => 'high',
                'special_traits' => json_encode(['herbicide tolerant', 'high protein', 'good oil content']),
                'growing_tips' => 'Plant after soil temperature reaches 50°F. Inoculate with Rhizobia bacteria.',
            ],

            // Potato varieties
            [
                'commodity_id' => $potato->id,
                'name' => 'Russet Burbank',
                'description' => 'Popular variety for french fries and baking with excellent storage quality.',
                'origin_country' => 'United States',
                'maturity_days' => 95,
                'yield_potential' => 'high',
                'disease_resistance' => 'medium',
                'pest_resistance' => 'low',
                'drought_tolerance' => 'medium',
                'heat_tolerance' => 'low',
                'special_traits' => json_encode(['processing quality', 'long storage', 'high starch']),
                'growing_tips' => 'Plant in cool weather. Hill up soil around plants as they grow.',
            ],
            [
                'commodity_id' => $potato->id,
                'name' => 'Defender',
                'description' => 'Late blight resistant variety with good all-around performance.',
                'origin_country' => 'Scotland',
                'maturity_days' => 90,
                'yield_potential' => 'medium',
                'disease_resistance' => 'high',
                'pest_resistance' => 'high',
                'drought_tolerance' => 'medium',
                'heat_tolerance' => 'medium',
                'special_traits' => json_encode(['late blight resistant', 'scab resistant', 'versatile use']),
                'growing_tips' => 'Excellent choice for organic production. Naturally resistant to many diseases.',
            ],
        ];

        foreach ($varieties as $varietyData) {
            Variety::create($varietyData);
        }
    }
}