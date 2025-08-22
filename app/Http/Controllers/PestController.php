<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Pest;
use App\Models\Insecticide;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PestController extends Controller
{
    /**
     * Display the pest detection interface.
     */
    public function index()
    {
        $recentPests = Pest::orderBy('created_at', 'desc')
            ->take(6)
            ->get(['id', 'name', 'type', 'severity', 'image_url']);

        $pestTypes = Pest::select('type')
            ->distinct()
            ->orderBy('type')
            ->pluck('type');

        return Inertia::render('pest-detection/index', [
            'recentPests' => $recentPests,
            'pestTypes' => $pestTypes
        ]);
    }

    /**
     * Handle pest identification via image upload.
     */
    public function store(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
            'crop_type' => 'nullable|string',
            'symptoms' => 'nullable|string',
        ]);

        // In a real application, this would use AI/ML to identify the pest
        // For now, we'll simulate by finding pests that match the crop type
        $query = Pest::query();

        if ($request->filled('crop_type')) {
            $query->whereJsonContains('host_crops', $request->crop_type);
        }

        // Get a random selection to simulate AI identification
        $possiblePests = $query->inRandomOrder()->take(3)->get();

        // If no matches, get some random pests
        if ($possiblePests->isEmpty()) {
            $possiblePests = Pest::inRandomOrder()->take(3)->get();
        }

        return Inertia::render('pest-detection/results', [
            'identifiedPests' => $possiblePests,
            'confidence' => random_int(75, 95), // Simulated confidence score
            'uploadedImage' => $request->file('image')->store('pest-images', 'public')
        ]);
    }

    /**
     * Display detailed information about a specific pest.
     */
    public function show(Pest $pest)
    {
        // Get recommended insecticides for this pest
        $insecticides = Insecticide::whereJsonContains('target_pests', $pest->name)
            ->orWhereJsonContains('target_pests', $pest->type)
            ->get();

        return Inertia::render('pest-detection/show', [
            'pest' => $pest,
            'insecticides' => $insecticides
        ]);
    }


}