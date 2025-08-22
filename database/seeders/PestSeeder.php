<?php

namespace Database\Seeders;

use App\Models\Pest;
use Illuminate\Database\Seeder;

class PestSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $pests = [
            [
                'name' => 'Corn Borer',
                'scientific_name' => 'Ostrinia nubilalis',
                'type' => 'insect',
                'description' => 'A destructive moth larvae that bores into corn stalks and ears.',
                'symptoms' => 'Holes in corn stalks, broken tassels, sawdust-like frass around entry holes.',
                'lifecycle' => 'Complete metamorphosis with egg, larva, pupa, and adult stages.',
                'severity' => 'high',
                'image_url' => '/images/pests/corn-borer.jpg',
                'host_crops' => json_encode(['corn', 'sorghum', 'millet']),
                'prevention_methods' => 'Crop rotation, destroy crop residues, use pheromone traps.',
                'control_methods' => 'Bt corn varieties, timely insecticide application, biological control agents.',
                'organic_control' => 'Trichogramma wasps, Bacillus thuringiensis spray, neem oil.',
            ],
            [
                'name' => 'Late Blight',
                'scientific_name' => 'Phytophthora infestans',
                'type' => 'disease',
                'description' => 'A devastating fungal disease affecting potatoes and tomatoes.',
                'symptoms' => 'Brown spots on leaves with white fuzzy growth underneath, rapid plant death.',
                'lifecycle' => 'Spreads through spores in cool, moist conditions.',
                'severity' => 'critical',
                'image_url' => '/images/pests/late-blight.jpg',
                'host_crops' => json_encode(['potato', 'tomato']),
                'prevention_methods' => 'Use certified seed, proper spacing, avoid overhead irrigation.',
                'control_methods' => 'Fungicide applications, resistant varieties, field sanitation.',
                'organic_control' => 'Copper-based fungicides, compost tea, resistant varieties.',
            ],
            [
                'name' => 'Aphids',
                'scientific_name' => 'Aphidoidea',
                'type' => 'insect',
                'description' => 'Small, soft-bodied insects that feed on plant sap.',
                'symptoms' => 'Curled or yellowing leaves, sticky honeydew, stunted growth.',
                'lifecycle' => 'Rapid reproduction with both sexual and asexual cycles.',
                'severity' => 'medium',
                'image_url' => '/images/pests/aphids.jpg',
                'host_crops' => json_encode(['tomato', 'potato', 'corn', 'wheat', 'soybean']),
                'prevention_methods' => 'Beneficial insects, reflective mulches, proper nutrition.',
                'control_methods' => 'Insecticidal soap, systemic insecticides, beneficial insects.',
                'organic_control' => 'Ladybugs, lacewings, insecticidal soap, neem oil.',
            ],
            [
                'name' => 'Armyworm',
                'scientific_name' => 'Spodoptera frugiperda',
                'type' => 'insect',
                'description' => 'Caterpillars that feed on grasses and can cause severe crop damage.',
                'symptoms' => 'Ragged holes in leaves, complete defoliation, feeding on growing points.',
                'lifecycle' => 'Four-stage lifecycle: egg, larva, pupa, adult moth.',
                'severity' => 'high',
                'image_url' => '/images/pests/armyworm.jpg',
                'host_crops' => json_encode(['corn', 'rice', 'wheat', 'sorghum']),
                'prevention_methods' => 'Monitor fields regularly, destroy egg masses, use pheromone traps.',
                'control_methods' => 'Early detection, insecticide application, resistant varieties.',
                'organic_control' => 'Bt spray, beneficial nematodes, parasitic wasps.',
            ],
            [
                'name' => 'Powdery Mildew',
                'scientific_name' => 'Erysiphales',
                'type' => 'disease',
                'description' => 'Fungal disease that appears as white powdery growth on leaves.',
                'symptoms' => 'White powdery spots on leaves, yellowing, premature leaf drop.',
                'lifecycle' => 'Survives winter on crop residue, spreads via wind-blown spores.',
                'severity' => 'medium',
                'image_url' => '/images/pests/powdery-mildew.jpg',
                'host_crops' => json_encode(['tomato', 'wheat', 'soybean']),
                'prevention_methods' => 'Proper spacing, resistant varieties, avoid overhead watering.',
                'control_methods' => 'Fungicide sprays, resistant cultivars, field sanitation.',
                'organic_control' => 'Sulfur dust, baking soda spray, milk solution.',
            ],
            [
                'name' => 'Colorado Potato Beetle',
                'scientific_name' => 'Leptinotarsa decemlineata',
                'type' => 'insect',
                'description' => 'Yellow and black striped beetle that defoliates potato plants.',
                'symptoms' => 'Chewed leaves, complete defoliation, yellow egg masses on leaf undersides.',
                'lifecycle' => 'Overwinters in soil, emerges in spring to mate and lay eggs.',
                'severity' => 'high',
                'image_url' => '/images/pests/colorado-beetle.jpg',
                'host_crops' => json_encode(['potato', 'tomato']),
                'prevention_methods' => 'Crop rotation, mulching, row covers.',
                'control_methods' => 'Hand picking, insecticide application, resistant varieties.',
                'organic_control' => 'Bt spray, diatomaceous earth, beneficial insects.',
            ],
        ];

        foreach ($pests as $pestData) {
            Pest::create($pestData);
        }
    }
}