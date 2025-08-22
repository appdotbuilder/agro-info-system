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
    severity: string;
    image_url: string | null;
    host_crops: string[];
}

interface Props {
    identifiedPests: Pest[];
    confidence: number;
    uploadedImage: string;
    [key: string]: unknown;
}

export default function PestDetectionResults({ identifiedPests, confidence, uploadedImage }: Props) {
    const getSeverityColor = (severity: string) => {
        const colors = {
            'critical': 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700',
            'high': 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900 dark:text-orange-200 dark:border-orange-700',
            'medium': 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700',
            'low': 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700'
        };
        return colors[severity as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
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

    const getConfidenceColor = (confidence: number) => {
        if (confidence >= 90) return 'text-green-600 dark:text-green-400';
        if (confidence >= 75) return 'text-yellow-600 dark:text-yellow-400';
        return 'text-red-600 dark:text-red-400';
    };

    return (
        <AppShell>
            <Head title="Pest Detection Results - AgriInfo" />
            
            <div className="max-w-7xl mx-auto p-6">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                        <Link href="/pest-detection" className="hover:text-green-600 dark:hover:text-green-400">
                            Pest Detection
                        </Link>
                        <span className="mx-2">→</span>
                        <span>Results</span>
                    </div>
                    
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        🔍 Pest Identification Results
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300">
                        AI analysis completed with {confidence}% confidence
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Results */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Analysis Summary */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                        📊 Analysis Summary
                                    </h2>
                                    <div className={`text-2xl font-bold ${getConfidenceColor(confidence)}`}>
                                        {confidence}%
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="grid md:grid-cols-3 gap-4 text-center">
                                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                            {identifiedPests.length}
                                        </div>
                                        <div className="text-sm text-blue-800 dark:text-blue-300 font-medium">
                                            Potential Matches
                                        </div>
                                    </div>
                                    <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                                            {confidence >= 75 ? 'High' : confidence >= 50 ? 'Medium' : 'Low'}
                                        </div>
                                        <div className="text-sm text-green-800 dark:text-green-300 font-medium">
                                            Confidence Level
                                        </div>
                                    </div>
                                    <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                            AI
                                        </div>
                                        <div className="text-sm text-purple-800 dark:text-purple-300 font-medium">
                                            Analysis Method
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Identified Pests */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                🎯 Identified Pests
                            </h2>
                            
                            {identifiedPests.map((pest, index) => (
                                <div
                                    key={pest.id}
                                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow"
                                >
                                    <div className="p-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center space-x-4">
                                                <div className="text-3xl">
                                                    {getTypeEmoji(pest.type)}
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                                        #{index + 1} {pest.name}
                                                    </h3>
                                                    {pest.scientific_name && (
                                                        <p className="text-sm italic text-gray-600 dark:text-gray-400">
                                                            {pest.scientific_name}
                                                        </p>
                                                    )}
                                                    <div className="flex items-center space-x-2 mt-1">
                                                        <span className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-xs font-medium capitalize">
                                                            {pest.type}
                                                        </span>
                                                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(pest.severity)}`}>
                                                            {pest.severity}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                                                    Match Probability
                                                </div>
                                                <div className={`text-xl font-bold ${getConfidenceColor(confidence - (index * 10))}`}>
                                                    {Math.max(confidence - (index * 10), 45)}%
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="mb-4">
                                            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                                                🚨 Symptoms
                                            </h4>
                                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                                {pest.symptoms}
                                            </p>
                                        </div>
                                        
                                        {pest.description && (
                                            <div className="mb-4">
                                                <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                                                    📝 Description
                                                </h4>
                                                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-2">
                                                    {pest.description}
                                                </p>
                                            </div>
                                        )}
                                        
                                        <div className="mb-4">
                                            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                                                🌾 Affected Crops
                                            </h4>
                                            <div className="flex flex-wrap gap-1">
                                                {pest.host_crops.slice(0, 5).map((crop, cropIndex) => (
                                                    <span
                                                        key={cropIndex}
                                                        className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 rounded-full text-xs capitalize"
                                                    >
                                                        {crop}
                                                    </span>
                                                ))}
                                                {pest.host_crops.length > 5 && (
                                                    <span className="px-2 py-1 bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 rounded-full text-xs">
                                                        +{pest.host_crops.length - 5} more
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        
                                        <div className="flex space-x-3">
                                            <Link
                                                href={`/pest-detection/${pest.id}`}
                                                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium text-center"
                                            >
                                                View Full Details
                                            </Link>
                                            <button
                                                onClick={() => navigator.share?.({
                                                    title: `${pest.name} Identification`,
                                                    text: `Identified pest: ${pest.name} with ${confidence}% confidence`,
                                                    url: window.location.href
                                                }) || navigator.clipboard?.writeText(window.location.href)}
                                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                                            >
                                                Share
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Next Steps */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                    🎯 Recommended Next Steps
                                </h2>
                            </div>
                            <div className="p-6">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-3">
                                        <h3 className="font-medium text-gray-900 dark:text-white">
                                            Immediate Actions
                                        </h3>
                                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                            <li className="flex items-start">
                                                <span className="mr-2">1.</span>
                                                <span>Confirm identification by comparing symptoms</span>
                                            </li>
                                            <li className="flex items-start">
                                                <span className="mr-2">2.</span>
                                                <span>Assess the extent of damage in your field</span>
                                            </li>
                                            <li className="flex items-start">
                                                <span className="mr-2">3.</span>
                                                <span>Review control recommendations for each pest</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="font-medium text-gray-900 dark:text-white">
                                            Long-term Planning
                                        </h3>
                                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                            <li className="flex items-start">
                                                <span className="mr-2">•</span>
                                                <span>Consider resistant varieties for future planting</span>
                                            </li>
                                            <li className="flex items-start">
                                                <span className="mr-2">•</span>
                                                <span>Implement integrated pest management strategies</span>
                                            </li>
                                            <li className="flex items-start">
                                                <span className="mr-2">•</span>
                                                <span>Monitor fields regularly for early detection</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Uploaded Image */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 sticky top-6">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    📷 Analyzed Image
                                </h3>
                            </div>
                            <div className="p-6">
                                <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden mb-4">
                                    <img
                                        src={`/storage/${uploadedImage}`}
                                        alt="Uploaded crop image"
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y3ZjdmNyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjYWFhIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+SW1hZ2U8L3RleHQ+PC9zdmc+';
                                        }}
                                    />
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Analysis completed using advanced AI image recognition
                                </p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    🚀 Quick Actions
                                </h3>
                                <div className="space-y-3">
                                    <Link
                                        href="/pest-detection"
                                        className="w-full inline-flex items-center justify-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium"
                                    >
                                        📸 Analyze Another Image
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

                        {/* Confidence Explanation */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    📊 Confidence Levels
                                </h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center space-x-2">
                                        <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                                        <span className="text-gray-600 dark:text-gray-400">90%+ Very High</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                                        <span className="text-gray-600 dark:text-gray-400">75-89% High</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
                                        <span className="text-gray-600 dark:text-gray-400">50-74% Medium</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                                        <span className="text-gray-600 dark:text-gray-400">&lt;50% Low</span>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                                    Higher confidence indicates better image quality and clearer symptoms.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}