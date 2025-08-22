<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pest;
use Illuminate\Http\Request;

class PestSearchController extends Controller
{
    /**
     * Search pests for chatbot functionality.
     */
    public function __invoke(Request $request)
    {
        $request->validate([
            'query' => 'required|string|min:2',
        ]);

        $query = $request->input('query');

        $pests = Pest::where('name', 'like', "%{$query}%")
            ->orWhere('symptoms', 'like', "%{$query}%")
            ->orWhere('description', 'like', "%{$query}%")
            ->orWhereJsonContains('host_crops', $query)
            ->limit(10)
            ->get(['id', 'name', 'type', 'severity', 'symptoms']);

        return response()->json([
            'pests' => $pests,
            'query' => $query
        ]);
    }
}