import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Region {
    id: number;
    name: string;
    description: string | null;
    latitude: number;
    longitude: number;
    climate_zone: string;
    avg_rainfall: number | null;
    avg_temperature: number | null;
    soil_ph_min: number | null;
    soil_ph_max: number | null;
    soil_type: string | null;
}

interface Recommendation {
    commodity: {
        id: number;
        name: string;
        category: string;
        image_url: string | null;
    };
    suitability_score: string;
    planting_season: string;
    regional_notes: string | null;
    expected_yield: number | null;
    yield_unit: string | null;
}

interface Props {
    region: Region;
    recommendations: Recommendation[];
    [key: string]: unknown;
}

export default function RegionShow({ region, recommendations }: Props) {
    const getSuitabilityColor = (score: string) => {
        const colors = {
            'excellent': 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700',
            'good': 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-700',
            'fair': 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700',
            'poor': 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700'
        };
        return colors[score as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    const getCategoryEmoji = (category: string) => {
        const emojiMap: { [key: string]: string } = {
            'grain': '🌾',
            'vegetable': '🥕',
            'fruit': '🍎',
            'legume': '🫘',
            'root': '🥔',
            'herb': '🌿'
        };
        return emojiMap[category.toLowerCase()] || '🌱';
    };

    const getClimateEmoji = (climate: string) => {
        const climateMap: { [key: string]: string } = {
            'tropical': '🌴',
            'temperate': '🌤️',
            'arid': '🏜️',
            'continental': '❄️',
            'mediterranean': '🌊',
            'subtropical': '🌺'
        };
        return climateMap[climate.toLowerCase()] || '🌍';
    };

    return (
        <AppShell>
            <Head title={`${region.name} - Regional Analysis`} />
            
            <div className="max-w-7xl mx-auto p-6">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                        <Link href="/regions" className="hover:text-green-600 dark:hover:text-green-400">
                            Regions
                        </Link>
                        <span className="mx-2">→</span>
                        <span>{region.name}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                                📍 {region.name}
                            </h1>
                            <p className="text-gray-600 dark:text-gray-300 max-w-3xl">
                                {region.description}
                            </p>
                        </div>
                        <div className="text-6xl">
                            {getClimateEmoji(region.climate_zone)}
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Environmental Data */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 sticky top-6">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    🌡️ Environmental Data
                                </h2>
                            </div>
                            
                            <div className="p-6 space-y-4">
                                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                                            🌡️ Average Temperature
                                        </span>
                                    </div>
                                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-300">
                                        {region.avg_temperature ? `${region.avg_temperature}°C` : 'N/A'}
                                    </span>
                                </div>
                                
                                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-green-800 dark:text-green-200">
                                            🌧️ Annual Rainfall
                                        </span>
                                    </div>
                                    <span className="text-2xl font-bold text-green-600 dark:text-green-300">
                                        {region.avg_rainfall ? `${region.avg_rainfall}mm` : 'N/A'}
                                    </span>
                                </div>
                                
                                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                            🧪 Soil pH Range
                                        </span>
                                    </div>
                                    <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-300">
                                        {region.soil_ph_min && region.soil_ph_max 
                                            ? `${region.soil_ph_min} - ${region.soil_ph_max}` 
                                            : 'N/A'}
                                    </span>
                                </div>
                                
                                <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-amber-800 dark:text-amber-200">
                                            🏔️ Soil Type
                                        </span>
                                    </div>
                                    <span className="text-lg font-semibold text-amber-600 dark:text-amber-300 capitalize">
                                        {region.soil_type || 'N/A'}
                                    </span>
                                </div>
                                
                                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-purple-800 dark:text-purple-200">
                                            🌍 Climate Zone
                                        </span>
                                    </div>
                                    <span className="text-lg font-semibold text-purple-600 dark:text-purple-300 capitalize">
                                        {region.climate_zone}
                                    </span>
                                </div>
                                
                                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                        <p>📍 Coordinates</p>
                                        <p className="font-mono">
                                            {region.latitude.toFixed(4)}, {region.longitude.toFixed(4)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Crop Recommendations */}
                    <div className="lg:col-span-2">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    🌾 Recommended Crops
                                </h2>
                                <p className="text-gray-600 dark:text-gray-400 mt-1">
                                    Crops suited for this region's environmental conditions
                                </p>
                            </div>
                            
                            <div className="p-6">
                                {recommendations.length > 0 ? (
                                    <div className="grid gap-6">
                                        {recommendations.map((rec, index) => (
                                            <div
                                                key={index}
                                                className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-lg transition-shadow"
                                            >
                                                <div className="flex items-start justify-between mb-4">
                                                    <div className="flex items-center space-x-4">
                                                        <div className="text-3xl">
                                                            {getCategoryEmoji(rec.commodity.category)}
                                                        </div>
                                                        <div>
                                                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                                                {rec.commodity.name}
                                                            </h3>
                                                            <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                                                                {rec.commodity.category}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getSuitabilityColor(rec.suitability_score)}`}>
                                                        {rec.suitability_score}
                                                    </span>
                                                </div>
                                                
                                                <div className="grid md:grid-cols-2 gap-4 mb-4">
                                                    <div>
                                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                            📅 Planting Season:
                                                        </span>
                                                        <p className="text-gray-900 dark:text-white">
                                                            {rec.planting_season}
                                                        </p>
                                                    </div>
                                                    {rec.expected_yield && (
                                                        <div>
                                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                                📊 Expected Yield:
                                                            </span>
                                                            <p className="text-gray-900 dark:text-white">
                                                                {rec.expected_yield} {rec.yield_unit}
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                                
                                                {rec.regional_notes && (
                                                    <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
                                                            📝 Regional Notes:
                                                        </span>
                                                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                                                            {rec.regional_notes}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12">
                                        <div className="text-4xl mb-4">🌱</div>
                                        <p className="text-gray-500 dark:text-gray-400">
                                            No crop recommendations available for this region yet.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        {/* Quick Actions */}
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                href="/varieties"
                                className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                            >
                                🌱 Browse Varieties
                            </Link>
                            <Link
                                href="/pest-detection"
                                className="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium"
                            >
                                🔍 Detect Pests
                            </Link>
                            <Link
                                href="/regions"
                                className="inline-flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
                            >
                                ← Back to Regions
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}