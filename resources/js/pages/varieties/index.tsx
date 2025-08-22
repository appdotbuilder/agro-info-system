import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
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

interface Commodity {
    id: number;
    name: string;
}

interface Props {
    varieties: {
        data: Variety[];
        links: { url: string | null; label: string; active: boolean; }[];
        current_page: number;
        last_page: number;
        total: number;
    };
    commodities: Commodity[];
    filters: {
        commodity_id?: number;
        disease_resistance?: string;
        pest_resistance?: string;
        drought_tolerance?: string;
        yield_potential?: string;
        search?: string;
    };
    [key: string]: unknown;
}

export default function VarietiesIndex({ varieties, commodities, filters }: Props) {
    const [searchQuery, setSearchQuery] = useState(filters.search || '');
    const [selectedFilters, setSelectedFilters] = useState(filters);

    const handleFilterChange = (key: string, value: string) => {
        const newFilters = { ...selectedFilters, [key]: value === '' ? undefined : value };
        setSelectedFilters(newFilters);
        
        // Remove undefined values for URL
        const cleanFilters = Object.fromEntries(
            Object.entries(newFilters).filter(([, v]) => v !== undefined && v !== '')
        );
        
        router.get(route('varieties.index'), cleanFilters, {
            preserveState: true,
            replace: true,
        });
    };

    const handleSearch = () => {
        handleFilterChange('search', searchQuery);
    };

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedFilters({});
        router.get(route('varieties.index'));
    };

    const getResistanceBadge = (level: string) => {
        const colors = {
            'high': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
            'medium': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
            'low': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
        };
        return colors[level as keyof typeof colors] || 'bg-gray-100 text-gray-800';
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

    return (
        <AppShell>
            <Head title="Crop Varieties - AgriInfo" />
            
            <div className="max-w-7xl mx-auto p-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        🌱 Crop Varieties Database
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300 max-w-3xl">
                        Explore our comprehensive database of crop varieties with detailed information about 
                        pest resistance, disease tolerance, and growing characteristics.
                    </p>
                </div>

                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Filters Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 sticky top-6">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    🔍 Filters
                                </h2>
                            </div>
                            
                            <div className="p-6 space-y-6">
                                {/* Search */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Search Varieties
                                    </label>
                                    <div className="flex">
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                            placeholder="Enter variety name..."
                                            className="flex-1 rounded-l-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                                        />
                                        <button
                                            onClick={handleSearch}
                                            className="px-4 py-2 bg-green-600 text-white rounded-r-lg hover:bg-green-700 transition-colors"
                                        >
                                            🔍
                                        </button>
                                    </div>
                                </div>

                                {/* Commodity Filter */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Crop Type
                                    </label>
                                    <select
                                        value={selectedFilters.commodity_id || ''}
                                        onChange={(e) => handleFilterChange('commodity_id', e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                                    >
                                        <option value="">All Crops</option>
                                        {commodities.map((commodity) => (
                                            <option key={commodity.id} value={commodity.id}>
                                                {commodity.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Resistance Filters */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Disease Resistance
                                    </label>
                                    <select
                                        value={selectedFilters.disease_resistance || ''}
                                        onChange={(e) => handleFilterChange('disease_resistance', e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                                    >
                                        <option value="">Any Level</option>
                                        <option value="high">High Resistance</option>
                                        <option value="medium">Medium Resistance</option>
                                        <option value="low">Low Resistance</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Pest Resistance
                                    </label>
                                    <select
                                        value={selectedFilters.pest_resistance || ''}
                                        onChange={(e) => handleFilterChange('pest_resistance', e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                                    >
                                        <option value="">Any Level</option>
                                        <option value="high">High Resistance</option>
                                        <option value="medium">Medium Resistance</option>
                                        <option value="low">Low Resistance</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Drought Tolerance
                                    </label>
                                    <select
                                        value={selectedFilters.drought_tolerance || ''}
                                        onChange={(e) => handleFilterChange('drought_tolerance', e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                                    >
                                        <option value="">Any Level</option>
                                        <option value="high">High Tolerance</option>
                                        <option value="medium">Medium Tolerance</option>
                                        <option value="low">Low Tolerance</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Yield Potential
                                    </label>
                                    <select
                                        value={selectedFilters.yield_potential || ''}
                                        onChange={(e) => handleFilterChange('yield_potential', e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                                    >
                                        <option value="">Any Potential</option>
                                        <option value="high">High Yield</option>
                                        <option value="medium">Medium Yield</option>
                                        <option value="low">Low Yield</option>
                                    </select>
                                </div>

                                {/* Clear Filters */}
                                <button
                                    onClick={clearFilters}
                                    className="w-full px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Varieties Grid */}
                    <div className="lg:col-span-3">
                        <div className="mb-6 flex items-center justify-between">
                            <p className="text-gray-600 dark:text-gray-300">
                                Showing {varieties.data.length} of {varieties.total} varieties
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {varieties.data.map((variety) => (
                                <div
                                    key={variety.id}
                                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:scale-105 transition-all"
                                >
                                    <div className="p-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                                                    {variety.name}
                                                </h3>
                                                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                                    <span className="mr-2">
                                                        {getCategoryEmoji(variety.commodity.category)}
                                                    </span>
                                                    {variety.commodity.name}
                                                </div>
                                            </div>
                                        </div>
                                        
                                        {variety.description && (
                                            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                                                {variety.description}
                                            </p>
                                        )}
                                        
                                        {/* Resistance Badges */}
                                        <div className="mb-4 space-y-2">
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="text-gray-500 dark:text-gray-400">Disease:</span>
                                                <span className={`px-2 py-1 rounded-full ${getResistanceBadge(variety.disease_resistance)} font-medium`}>
                                                    {variety.disease_resistance}
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="text-gray-500 dark:text-gray-400">Pest:</span>
                                                <span className={`px-2 py-1 rounded-full ${getResistanceBadge(variety.pest_resistance)} font-medium`}>
                                                    {variety.pest_resistance}
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="text-gray-500 dark:text-gray-400">Drought:</span>
                                                <span className={`px-2 py-1 rounded-full ${getResistanceBadge(variety.drought_tolerance)} font-medium`}>
                                                    {variety.drought_tolerance}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        {/* Additional Info */}
                                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                                            {variety.maturity_days && (
                                                <div>Maturity: {variety.maturity_days} days</div>
                                            )}
                                            {variety.origin_country && (
                                                <div>Origin: {variety.origin_country}</div>
                                            )}
                                        </div>
                                        
                                        <button
                                            onClick={() => router.get(route('varieties.show', variety.id))}
                                            className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                                        >
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        {varieties.last_page > 1 && (
                            <div className="mt-8 flex justify-center">
                                <nav className="flex items-center space-x-2">
                                    {varieties.links.map((link, index) => (
                                        <button
                                            key={index}
                                            onClick={() => link.url && router.get(link.url)}
                                            disabled={!link.url}
                                            className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                                                link.active
                                                    ? 'bg-green-600 text-white'
                                                    : link.url
                                                    ? 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                                                    : 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </nav>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppShell>
    );
}