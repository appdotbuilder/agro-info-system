<?php

namespace Database\Seeders;

use App\Models\Insecticide;
use Illuminate\Database\Seeder;

class InsecticideSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $insecticides = [
            [
                'name' => 'Bt Spray',
                'active_ingredient' => 'Bacillus thuringiensis',
                'type' => 'biological',
                'brand' => 'BioControl',
                'description' => 'Organic insecticide derived from naturally occurring bacteria.',
                'application_method' => 'Foliar spray',
                'dosage_rate' => '1-2 tablespoons per gallon of water',
                'preharvest_interval' => 0,
                'toxicity_level' => 'low',
                'safety_precautions' => 'Generally safe for humans and beneficial insects. Wear protective clothing when mixing.',
                'target_pests' => json_encode(['Corn Borer', 'Armyworm', 'caterpillars']),
            ],
            [
                'name' => 'Imidacloprid 200SL',
                'active_ingredient' => 'Imidacloprid',
                'type' => 'insecticide',
                'brand' => 'Admire Pro',
                'description' => 'Systemic neonicotinoid insecticide for sucking and chewing pests.',
                'application_method' => 'Soil drench or foliar spray',
                'dosage_rate' => '0.5-1.0 ml per liter of water',
                'preharvest_interval' => 21,
                'toxicity_level' => 'medium',
                'safety_precautions' => 'Avoid contact with skin and eyes. Do not spray during bee foraging hours.',
                'target_pests' => json_encode(['Aphids', 'Colorado Potato Beetle', 'thrips']),
            ],
            [
                'name' => 'Copper Fungicide',
                'active_ingredient' => 'Copper sulfate',
                'type' => 'fungicide',
                'brand' => 'Bonide Copper',
                'description' => 'Broad-spectrum fungicide for disease control in various crops.',
                'application_method' => 'Foliar spray',
                'dosage_rate' => '2-4 tablespoons per gallon of water',
                'preharvest_interval' => 1,
                'toxicity_level' => 'low',
                'safety_precautions' => 'May cause leaf burn in sensitive plants. Use protective equipment.',
                'target_pests' => json_encode(['Late Blight', 'Powdery Mildew', 'bacterial diseases']),
            ],
            [
                'name' => 'Neem Oil',
                'active_ingredient' => 'Azadirachtin',
                'type' => 'biological',
                'brand' => 'Garden Safe',
                'description' => 'Natural insecticide and fungicide derived from neem tree.',
                'application_method' => 'Foliar spray',
                'dosage_rate' => '2-4 tablespoons per gallon of water',
                'preharvest_interval' => 0,
                'toxicity_level' => 'low',
                'safety_precautions' => 'Apply in evening to avoid leaf burn. Safe for beneficial insects when dry.',
                'target_pests' => json_encode(['Aphids', 'Armyworm', 'Powdery Mildew', 'soft-bodied insects']),
            ],
            [
                'name' => 'Chlorpyrifos 480EC',
                'active_ingredient' => 'Chlorpyrifos',
                'type' => 'insecticide',
                'brand' => 'Dursban',
                'description' => 'Broad-spectrum organophosphate insecticide for soil and foliar pests.',
                'application_method' => 'Soil application or foliar spray',
                'dosage_rate' => '2-3 ml per liter of water',
                'preharvest_interval' => 35,
                'toxicity_level' => 'high',
                'safety_precautions' => 'Highly toxic. Use full protective equipment. Restricted use pesticide.',
                'target_pests' => json_encode(['Corn Borer', 'Colorado Potato Beetle', 'soil insects']),
            ],
            [
                'name' => 'Insecticidal Soap',
                'active_ingredient' => 'Potassium salts of fatty acids',
                'type' => 'insecticide',
                'brand' => 'Safer Brand',
                'description' => 'Contact insecticide made from natural plant oils and animal fats.',
                'application_method' => 'Foliar spray',
                'dosage_rate' => '2-5 tablespoons per gallon of water',
                'preharvest_interval' => 0,
                'toxicity_level' => 'low',
                'safety_precautions' => 'Safe for humans and pets when used as directed. May cause mild skin irritation.',
                'target_pests' => json_encode(['Aphids', 'soft-bodied insects', 'spider mites']),
            ],
            [
                'name' => 'Propiconazole 250EC',
                'active_ingredient' => 'Propiconazole',
                'type' => 'fungicide',
                'brand' => 'Banner Maxx',
                'description' => 'Systemic triazole fungicide for disease prevention and control.',
                'application_method' => 'Foliar spray',
                'dosage_rate' => '1-2 ml per liter of water',
                'preharvest_interval' => 14,
                'toxicity_level' => 'medium',
                'safety_precautions' => 'Avoid inhalation and skin contact. Use respiratory protection.',
                'target_pests' => json_encode(['Late Blight', 'Powdery Mildew', 'rust diseases']),
            ],
            [
                'name' => 'Spinosad',
                'active_ingredient' => 'Spinosad',
                'type' => 'biological',
                'brand' => 'Entrust',
                'description' => 'Naturally derived insecticide from soil bacteria fermentation.',
                'application_method' => 'Foliar spray',
                'dosage_rate' => '1-2 ml per liter of water',
                'preharvest_interval' => 1,
                'toxicity_level' => 'low',
                'safety_precautions' => 'Organic approved. Toxic to bees during application, safe when dry.',
                'target_pests' => json_encode(['Armyworm', 'caterpillars', 'thrips', 'leaf miners']),
            ],
        ];

        foreach ($insecticides as $insecticideData) {
            Insecticide::create($insecticideData);
        }
    }
}