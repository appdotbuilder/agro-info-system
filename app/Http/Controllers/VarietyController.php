<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Variety;
use App\Models\Commodity;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VarietyController extends Controller
{
    /**
     * Display a listing of varieties with filtering options.
     */
    public function index(Request $request)
    {
        $query = Variety::with('commodity');

        // Filter by commodity if specified
        if ($request->filled('commodity_id')) {
            $query->where('commodity_id', $request->commodity_id);
        }

        // Filter by resistance levels
        if ($request->filled('disease_resistance')) {
            $query->where('disease_resistance', $request->disease_resistance);
        }

        if ($request->filled('pest_resistance')) {
            $query->where('pest_resistance', $request->pest_resistance);
        }

        if ($request->filled('drought_tolerance')) {
            $query->where('drought_tolerance', $request->drought_tolerance);
        }

        if ($request->filled('yield_potential')) {
            $query->where('yield_potential', $request->yield_potential);
        }

        // Search by name
        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        $varieties = $query->paginate(12);
        $commodities = Commodity::orderBy('name')->get(['id', 'name']);

        return Inertia::render('varieties/index', [
            'varieties' => $varieties,
            'commodities' => $commodities,
            'filters' => $request->only([
                'commodity_id', 'disease_resistance', 'pest_resistance', 
                'drought_tolerance', 'yield_potential', 'search'
            ])
        ]);
    }

    /**
     * Display the specified variety with detailed information.
     */
    public function show(Variety $variety)
    {
        $variety->load('commodity');

        return Inertia::render('varieties/show', [
            'variety' => $variety
        ]);
    }
}