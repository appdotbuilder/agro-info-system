import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Region {
    id: number;
    name: string;
    description: string | null;
    latitude: number;
    longitude: number;
    boundaries: unknown;
    climate_zone: string;
    avg_rainfall: number | null;
    avg_temperature: number | null;
    soil_ph_min: number | null;
    soil_ph_max: number | null;
    soil_type: string | null;
    recommendations_count: number;
}

interface Props {
    regions: Region[];
    [key: string]: unknown;
}

export default function RegionsIndex({ regions }: Props) {
    const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);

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
            <Head title="Regional Analysis - AgriInfo" />
            
            <div className="max-w-7xl mx-auto p-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        🗺️ Agricultural Regions
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300 max-w-3xl">
                        Explore different agricultural regions and their environmental characteristics. 
                        Click on a region to view detailed climate data and crop recommendations.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Interactive Map Area */}
                    <div className="lg:col-span-2">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    Regional Map
                                </h2>
                                <p className="text-gray-600 dark:text-gray-400 mt-1">
                                    Click on regions below to view environmental data
                                </p>
                            </div>
                            
                            {/* Simulated Map Area */}
                            <div className="p-6">
                                <div className="bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900 dark:to-blue-900 rounded-lg h-96 flex items-center justify-center relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-teal-500/20"></div>
                                    <div className="text-center z-10">
                                        <div className="text-6xl mb-4">🌍</div>
                                        <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Interactive Map Coming Soon
                                        </p>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            Use the region cards below to explore agricultural data
                                        </p>
                                    </div>
                                    
                                    {/* Decorative Map Elements */}
                                    <div className="absolute top-10 left-10 w-8 h-8 bg-green-500 rounded-full opacity-70"></div>
                                    <div className="absolute bottom-20 right-16 w-6 h-6 bg-blue-500 rounded-full opacity-60"></div>
                                    <div className="absolute top-1/3 right-12 w-10 h-10 bg-yellow-500 rounded-full opacity-50"></div>
                                </div>
                            </div>
                        </div>

                        {/* Region Cards Grid */}
                        <div className="mt-8 grid md:grid-cols-2 gap-6">
                            {regions.map((region) => (
                                <div
                                    key={region.id}
                                    className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg border-2 cursor-pointer transition-all hover:shadow-xl hover:scale-105 ${
                                        selectedRegion?.id === region.id 
                                            ? 'border-green-500 ring-2 ring-green-200 dark:ring-green-800' 
                                            : 'border-gray-200 dark:border-gray-700 hover:border-green-300'
                                    }`}
                                    onClick={() => setSelectedRegion(region)}
                                >
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                                {region.name}
                                            </h3>
                                            <span className="text-2xl">
                                                {getClimateEmoji(region.climate_zone)}
                                            </span>
                                        </div>
                                        
                                        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                                            {region.description || 'Agricultural region with diverse growing conditions.'}
                                        </p>
                                        
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <span className="text-gray-500 dark:text-gray-400">Climate:</span>
                                                <p className="font-medium text-gray-900 dark:text-white capitalize">
                                                    {region.climate_zone}
                                                </p>
                                            </div>
                                            <div>
                                                <span className="text-gray-500 dark:text-gray-400">Recommendations:</span>
                                                <p className="font-medium text-gray-900 dark:text-white">
                                                    {region.recommendations_count} crops
                                                </p>
                                            </div>
                                        </div>
                                        
                                        <Link
                                            href={`/regions/${region.id}`}
                                            className="mt-4 inline-flex items-center text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 font-medium"
                                        >
                                            View Details →
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Environmental Data Panel */}
                    <div className="space-y-6">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    🌡️ Environmental Data
                                </h3>
                            </div>
                            
                            <div className="p-6">
                                {selectedRegion ? (
                                    <div className="space-y-4">
                                        <div>
                                            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                                                {selectedRegion.name}
                                            </h4>
                                            <p className="text-gray-600 dark:text-gray-400 text-sm">
                                                {selectedRegion.description}
                                            </p>
                                        </div>
                                        
                                        <div className="grid grid-cols-1 gap-3">
                                            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                                                        🌡️ Temperature
                                                    </span>
                                                    <span className="text-sm text-blue-600 dark:text-blue-300">
                                                        {selectedRegion.avg_temperature ? `${selectedRegion.avg_temperature}°C` : 'N/A'}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-medium text-green-800 dark:text-green-200">
                                                        🌧️ Rainfall
                                                    </span>
                                                    <span className="text-sm text-green-600 dark:text-green-300">
                                                        {selectedRegion.avg_rainfall ? `${selectedRegion.avg_rainfall}mm` : 'N/A'}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                                        🧪 Soil pH
                                                    </span>
                                                    <span className="text-sm text-yellow-600 dark:text-yellow-300">
                                                        {selectedRegion.soil_ph_min && selectedRegion.soil_ph_max 
                                                            ? `${selectedRegion.soil_ph_min} - ${selectedRegion.soil_ph_max}` 
                                                            : 'N/A'}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            {selectedRegion.soil_type && (
                                                <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm font-medium text-amber-800 dark:text-amber-200">
                                                            🏔️ Soil Type
                                                        </span>
                                                        <span className="text-sm text-amber-600 dark:text-amber-300 capitalize">
                                                            {selectedRegion.soil_type}
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        
                                        <Link
                                            href={`/regions/${selectedRegion.id}`}
                                            className="w-full mt-4 inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                        >
                                            View Crop Recommendations
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <div className="text-4xl mb-4">📊</div>
                                        <p className="text-gray-500 dark:text-gray-400">
                                            Select a region to view environmental data
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    📈 System Overview
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Total Regions</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">
                                            {regions.length}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Climate Zones</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">
                                            {new Set(regions.map(r => r.climate_zone)).size}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Total Recommendations</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">
                                            {regions.reduce((sum, r) => sum + r.recommendations_count, 0)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}