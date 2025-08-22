import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Variety {
    id: number;
    name: string;
    description: string | null;
    origin_country: string | null;
    maturity_days: number | null;
    yield_potential: string;
    disease_resistance: string;
    pest_resistance: string;
    drought_tolerance: string;
    heat_tolerance: string;
    special_traits: string[] | null;
    growing_tips: string | null;
    commodity: {
        id: number;
        name: string;
        category: string;
    };
}

interface Props {
    variety: Variety;
    [key: string]: unknown;
}

export default function VarietyShow({ variety }: Props) {
    const getResistanceBadge = (level: string) => {
        const colors = {
            'high': 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700',
            'medium': 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700',
            'low': 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700'
        };
        return colors[level as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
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

    const getResistanceIcon = (type: string) => {
        const icons = {
            'disease': '🦠',
            'pest': '🐛',
            'drought': '🏜️',
            'heat': '🌡️'
        };
        return icons[type as keyof typeof icons] || '🛡️';
    };

    return (
        <AppShell>
            <Head title={`${variety.name} - Variety Details`} />
            
            <div className="max-w-7xl mx-auto p-6">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                        <Link href="/varieties" className="hover:text-green-600 dark:hover:text-green-400">
                            Varieties
                        </Link>
                        <span className="mx-2">→</span>
                        <span>{variety.name}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="flex items-center space-x-3 mb-2">
                                <span className="text-4xl">
                                    {getCategoryEmoji(variety.commodity.category)}
                                </span>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {variety.name}
                                    </h1>
                                    <p className="text-lg text-gray-600 dark:text-gray-300">
                                        {variety.commodity.name} • {variety.commodity.category}
                                    </p>
                                </div>
                            </div>
                            {variety.origin_country && (
                                <p className="text-gray-500 dark:text-gray-400">
                                    🌍 Origin: {variety.origin_country}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Information */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Description */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    📝 Description
                                </h2>
                            </div>
                            <div className="p-6">
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                    {variety.description || 'No detailed description available for this variety.'}
                                </p>
                            </div>
                        </div>

                        {/* Resistance & Tolerance Ratings */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    🛡️ Resistance & Tolerance Profile
                                </h2>
                            </div>
                            <div className="p-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                <span className="text-xl">{getResistanceIcon('disease')}</span>
                                                <span className="font-medium text-gray-900 dark:text-white">
                                                    Disease Resistance
                                                </span>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getResistanceBadge(variety.disease_resistance)}`}>
                                                {variety.disease_resistance}
                                            </span>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                <span className="text-xl">{getResistanceIcon('pest')}</span>
                                                <span className="font-medium text-gray-900 dark:text-white">
                                                    Pest Resistance
                                                </span>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getResistanceBadge(variety.pest_resistance)}`}>
                                                {variety.pest_resistance}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                <span className="text-xl">{getResistanceIcon('drought')}</span>
                                                <span className="font-medium text-gray-900 dark:text-white">
                                                    Drought Tolerance
                                                </span>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getResistanceBadge(variety.drought_tolerance)}`}>
                                                {variety.drought_tolerance}
                                            </span>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                <span className="text-xl">{getResistanceIcon('heat')}</span>
                                                <span className="font-medium text-gray-900 dark:text-white">
                                                    Heat Tolerance
                                                </span>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getResistanceBadge(variety.heat_tolerance)}`}>
                                                {variety.heat_tolerance}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Special Traits */}
                        {variety.special_traits && variety.special_traits.length > 0 && (
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                        ✨ Special Traits
                                    </h2>
                                </div>
                                <div className="p-6">
                                    <div className="flex flex-wrap gap-2">
                                        {variety.special_traits.map((trait, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-sm font-medium"
                                            >
                                                {trait}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Growing Tips */}
                        {variety.growing_tips && (
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                        🌱 Growing Tips
                                    </h2>
                                </div>
                                <div className="p-6">
                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                        {variety.growing_tips}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Stats */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 sticky top-6">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    📊 Quick Stats
                                </h3>
                            </div>
                            
                            <div className="p-6 space-y-4">
                                {variety.maturity_days && (
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600 dark:text-gray-400">⏰ Days to Maturity</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">
                                            {variety.maturity_days}
                                        </span>
                                    </div>
                                )}
                                
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">📈 Yield Potential</span>
                                    <span className={`px-2 py-1 rounded-full text-sm font-medium ${getResistanceBadge(variety.yield_potential)}`}>
                                        {variety.yield_potential}
                                    </span>
                                </div>
                                
                                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                    <span className="text-sm text-gray-500 dark:text-gray-400">Category</span>
                                    <p className="font-medium text-gray-900 dark:text-white capitalize">
                                        {variety.commodity.category}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    🎯 Related Actions
                                </h3>
                                <div className="space-y-3">
                                    <Link
                                        href="/regions"
                                        className="w-full inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                                    >
                                        🗺️ Find Growing Regions
                                    </Link>
                                    <Link
                                        href="/pest-detection"
                                        className="w-full inline-flex items-center justify-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium"
                                    >
                                        🔍 Detect Pests
                                    </Link>
                                    <Link
                                        href={`/varieties?commodity_id=${variety.commodity.id}`}
                                        className="w-full inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                                    >
                                        🌱 Similar Varieties
                                    </Link>
                                    <Link
                                        href="/varieties"
                                        className="w-full inline-flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
                                    >
                                        ← Back to Varieties
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Resistance Legend */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    📚 Resistance Legend
                                </h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center space-x-2">
                                        <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-xs font-medium">
                                            High
                                        </span>
                                        <span className="text-gray-600 dark:text-gray-400">Excellent protection</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 rounded-full text-xs font-medium">
                                            Medium
                                        </span>
                                        <span className="text-gray-600 dark:text-gray-400">Moderate protection</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 rounded-full text-xs font-medium">
                                            Low
                                        </span>
                                        <span className="text-gray-600 dark:text-gray-400">Susceptible</span>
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