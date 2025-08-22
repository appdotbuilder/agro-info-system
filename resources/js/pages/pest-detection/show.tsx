import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Pest {
    id: number;
    name: string;
    scientific_name: string | null;
    type: string;
    description: string | null;
    symptoms: string;
    lifecycle: string | null;
    severity: string;
    image_url: string | null;
    host_crops: string[];
    prevention_methods: string | null;
    control_methods: string;
    organic_control: string | null;
}

interface Insecticide {
    id: number;
    name: string;
    active_ingredient: string;
    type: string;
    brand: string | null;
    description: string | null;
    application_method: string;
    dosage_rate: string;
    preharvest_interval: number | null;
    toxicity_level: string;
    safety_precautions: string;
    target_pests: string[];
}

interface Props {
    pest: Pest;
    insecticides: Insecticide[];
    [key: string]: unknown;
}

export default function PestShow({ pest, insecticides }: Props) {
    const getSeverityColor = (severity: string) => {
        const colors = {
            'critical': 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700',
            'high': 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900 dark:text-orange-200 dark:border-orange-700',
            'medium': 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700',
            'low': 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700'
        };
        return colors[severity as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    const getToxicityColor = (toxicity: string) => {
        const colors = {
            'high': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
            'medium': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
            'low': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
        };
        return colors[toxicity as keyof typeof colors] || 'bg-gray-100 text-gray-800';
    };

    const getTypeEmoji = (type: string) => {
        const emojiMap: { [key: string]: string } = {
            'insect': '🐛',
            'disease': '🦠',
            'weed': '🌿',
            'nematode': '🪱',
            'bird': '🐦',
            'mammal': '🐭'
        };
        return emojiMap[type] || '🔍';
    };

    const getInsecticideTypeEmoji = (type: string) => {
        const emojiMap: { [key: string]: string } = {
            'insecticide': '🐛',
            'fungicide': '🦠',
            'herbicide': '🌿',
            'nematicide': '🪱',
            'biological': '🌱'
        };
        return emojiMap[type] || '💊';
    };

    return (
        <AppShell>
            <Head title={`${pest.name} - Pest Details`} />
            
            <div className="max-w-7xl mx-auto p-6">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                        <Link href="/pest-detection" className="hover:text-green-600 dark:hover:text-green-400">
                            Pest Detection
                        </Link>
                        <span className="mx-2">→</span>
                        <span>{pest.name}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="flex items-center space-x-4 mb-4">
                                <span className="text-5xl">
                                    {getTypeEmoji(pest.type)}
                                </span>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {pest.name}
                                    </h1>
                                    {pest.scientific_name && (
                                        <p className="text-lg italic text-gray-600 dark:text-gray-400">
                                            {pest.scientific_name}
                                        </p>
                                    )}
                                    <div className="flex items-center space-x-3 mt-2">
                                        <span className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-sm font-medium capitalize">
                                            {pest.type}
                                        </span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(pest.severity)}`}>
                                            {pest.severity} severity
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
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
                                    {pest.description || 'No detailed description available for this pest.'}
                                </p>
                            </div>
                        </div>

                        {/* Symptoms */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    🚨 Symptoms & Damage
                                </h2>
                            </div>
                            <div className="p-6">
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                    {pest.symptoms}
                                </p>
                            </div>
                        </div>

                        {/* Lifecycle */}
                        {pest.lifecycle && (
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                        🔄 Lifecycle Information
                                    </h2>
                                </div>
                                <div className="p-6">
                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                        {pest.lifecycle}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Control Methods */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    🛡️ Control Methods
                                </h2>
                            </div>
                            <div className="p-6 space-y-6">
                                {/* Prevention */}
                                {pest.prevention_methods && (
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3 flex items-center">
                                            <span className="mr-2">🔒</span>
                                            Prevention
                                        </h3>
                                        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                                            <p className="text-gray-700 dark:text-gray-300">
                                                {pest.prevention_methods}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Control */}
                                <div>
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3 flex items-center">
                                        <span className="mr-2">⚔️</span>
                                        Control Measures
                                    </h3>
                                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                                        <p className="text-gray-700 dark:text-gray-300">
                                            {pest.control_methods}
                                        </p>
                                    </div>
                                </div>

                                {/* Organic Control */}
                                {pest.organic_control && (
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3 flex items-center">
                                            <span className="mr-2">🌱</span>
                                            Organic Control
                                        </h3>
                                        <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-4">
                                            <p className="text-gray-700 dark:text-gray-300">
                                                {pest.organic_control}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Recommended Insecticides */}
                        {insecticides.length > 0 && (
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                        💊 Recommended Treatments
                                    </h2>
                                </div>
                                <div className="p-6">
                                    <div className="grid gap-4">
                                        {insecticides.map((insecticide) => (
                                            <div
                                                key={insecticide.id}
                                                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                                            >
                                                <div className="flex items-start justify-between mb-3">
                                                    <div>
                                                        <h3 className="text-lg font-medium text-gray-900 dark:text-white flex items-center">
                                                            <span className="mr-2">{getInsecticideTypeEmoji(insecticide.type)}</span>
                                                            {insecticide.name}
                                                        </h3>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                                            Active: {insecticide.active_ingredient}
                                                        </p>
                                                        {insecticide.brand && (
                                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                                Brand: {insecticide.brand}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="flex flex-col items-end space-y-2">
                                                        <span className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-xs font-medium capitalize">
                                                            {insecticide.type}
                                                        </span>
                                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getToxicityColor(insecticide.toxicity_level)}`}>
                                                            {insecticide.toxicity_level} toxicity
                                                        </span>
                                                    </div>
                                                </div>
                                                
                                                <div className="grid md:grid-cols-2 gap-4 text-sm">
                                                    <div>
                                                        <span className="font-medium text-gray-700 dark:text-gray-300">Application:</span>
                                                        <p className="text-gray-600 dark:text-gray-400">{insecticide.application_method}</p>
                                                    </div>
                                                    <div>
                                                        <span className="font-medium text-gray-700 dark:text-gray-300">Dosage:</span>
                                                        <p className="text-gray-600 dark:text-gray-400">{insecticide.dosage_rate}</p>
                                                    </div>
                                                    {insecticide.preharvest_interval && (
                                                        <div>
                                                            <span className="font-medium text-gray-700 dark:text-gray-300">PHI:</span>
                                                            <p className="text-gray-600 dark:text-gray-400">{insecticide.preharvest_interval} days</p>
                                                        </div>
                                                    )}
                                                </div>
                                                
                                                <div className="mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                                                    <p className="text-xs text-yellow-800 dark:text-yellow-200 font-medium mb-1">⚠️ Safety Precautions:</p>
                                                    <p className="text-xs text-yellow-700 dark:text-yellow-300">
                                                        {insecticide.safety_precautions}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Host Crops */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 sticky top-6">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    🌾 Affected Crops
                                </h3>
                            </div>
                            <div className="p-6">
                                <div className="flex flex-wrap gap-2">
                                    {pest.host_crops.map((crop, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 rounded-full text-sm font-medium capitalize"
                                        >
                                            {crop}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    🎯 Related Actions
                                </h3>
                                <div className="space-y-3">
                                    <Link
                                        href="/pest-detection"
                                        className="w-full inline-flex items-center justify-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium"
                                    >
                                        🔍 Detect Other Pests
                                    </Link>
                                    <Link
                                        href="/varieties"
                                        className="w-full inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                                    >
                                        🛡️ Find Resistant Varieties
                                    </Link>
                                    <Link
                                        href="/regions"
                                        className="w-full inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                                    >
                                        🗺️ Regional Information
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Severity Info */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    📊 Severity Scale
                                </h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center space-x-2">
                                        <span className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 rounded-full text-xs font-medium">
                                            Critical
                                        </span>
                                        <span className="text-gray-600 dark:text-gray-400">Immediate action required</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="px-2 py-1 bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 rounded-full text-xs font-medium">
                                            High
                                        </span>
                                        <span className="text-gray-600 dark:text-gray-400">Significant crop damage</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 rounded-full text-xs font-medium">
                                            Medium
                                        </span>
                                        <span className="text-gray-600 dark:text-gray-400">Moderate impact</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-xs font-medium">
                                            Low
                                        </span>
                                        <span className="text-gray-600 dark:text-gray-400">Minor concern</span>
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