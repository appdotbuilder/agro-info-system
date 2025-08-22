import React from 'react';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="AgriInfo - Agricultural Information System">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900 dark:to-emerald-900">
                {/* Header */}
                <header className="relative z-10 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-green-200 dark:border-green-800">
                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <nav className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl">🌾</span>
                                <h1 className="text-2xl font-bold text-green-800 dark:text-green-200">AgriInfo</h1>
                            </div>
                            <div className="flex items-center space-x-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="text-green-700 hover:text-green-800 dark:text-green-300 dark:hover:text-green-200"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                        >
                                            Register
                                        </Link>
                                    </>
                                )}
                            </div>
                        </nav>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6 py-20">
                        <div className="text-center">
                            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
                                🌍 Smart Agriculture Information System
                            </h2>
                            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                                Discover the best crops for your region, explore varieties with pest resistance, 
                                and identify agricultural threats with AI-powered pest detection.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/regions"
                                    className="inline-flex items-center px-8 py-4 bg-green-600 text-white text-lg font-semibold rounded-xl hover:bg-green-700 transform hover:scale-105 transition-all shadow-lg"
                                >
                                    🗺️ Explore Regions
                                </Link>
                                <Link
                                    href="/pest-detection"
                                    className="inline-flex items-center px-8 py-4 bg-orange-500 text-white text-lg font-semibold rounded-xl hover:bg-orange-600 transform hover:scale-105 transition-all shadow-lg"
                                >
                                    🔍 Detect Pests
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="py-20 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
                    <div className="max-w-7xl mx-auto px-6">
                        <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
                            🚀 Powerful Features for Modern Agriculture
                        </h3>
                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Interactive Map */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-green-100 dark:border-green-800 hover:transform hover:scale-105 transition-all">
                                <div className="text-4xl mb-4">🗺️</div>
                                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Interactive Regional Map</h4>
                                <p className="text-gray-600 dark:text-gray-300 mb-6">
                                    Select regions on an interactive map to view environmental data, climate zones, 
                                    and get personalized crop recommendations based on local conditions.
                                </p>
                                <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                                    <li>• Climate zone analysis</li>
                                    <li>• Soil type information</li>
                                    <li>• Rainfall & temperature data</li>
                                    <li>• Crop suitability scores</li>
                                </ul>
                            </div>

                            {/* Variety Database */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-green-100 dark:border-green-800 hover:transform hover:scale-105 transition-all">
                                <div className="text-4xl mb-4">🌱</div>
                                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Comprehensive Variety Database</h4>
                                <p className="text-gray-600 dark:text-gray-300 mb-6">
                                    Browse and filter through hundreds of crop varieties with detailed information 
                                    about pest resistance, disease tolerance, and growing characteristics.
                                </p>
                                <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                                    <li>• Disease resistance ratings</li>
                                    <li>• Pest susceptibility data</li>
                                    <li>• Drought tolerance levels</li>
                                    <li>• Yield potential analysis</li>
                                </ul>
                            </div>

                            {/* AI Pest Detection */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-green-100 dark:border-green-800 hover:transform hover:scale-105 transition-all">
                                <div className="text-4xl mb-4">🤖</div>
                                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">AI-Powered Pest Detection</h4>
                                <p className="text-gray-600 dark:text-gray-300 mb-6">
                                    Upload photos or chat with our AI to identify pests and diseases. Get instant 
                                    recommendations for treatment options and preventive measures.
                                </p>
                                <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                                    <li>• Image recognition technology</li>
                                    <li>• Intelligent chatbot assistance</li>
                                    <li>• Treatment recommendations</li>
                                    <li>• Insecticide suggestions</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Quick Access */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-6">
                        <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
                            🎯 Quick Access Tools
                        </h3>
                        <div className="grid md:grid-cols-2 gap-8">
                            <Link
                                href="/varieties"
                                className="group bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-8 text-white hover:from-emerald-600 hover:to-green-700 transform hover:scale-105 transition-all shadow-xl"
                            >
                                <div className="flex items-center mb-4">
                                    <span className="text-4xl mr-4">🌾</span>
                                    <h4 className="text-2xl font-bold">Browse Crop Varieties</h4>
                                </div>
                                <p className="text-emerald-100 group-hover:text-white transition-colors">
                                    Explore our comprehensive database of crop varieties with advanced filtering 
                                    options for resistance traits and growing characteristics.
                                </p>
                            </Link>

                            <Link
                                href="/regions"
                                className="group bg-gradient-to-r from-blue-500 to-teal-600 rounded-2xl p-8 text-white hover:from-blue-600 hover:to-teal-700 transform hover:scale-105 transition-all shadow-xl"
                            >
                                <div className="flex items-center mb-4">
                                    <span className="text-4xl mr-4">📍</span>
                                    <h4 className="text-2xl font-bold">Regional Analysis</h4>
                                </div>
                                <p className="text-blue-100 group-hover:text-white transition-colors">
                                    Get detailed environmental data and crop recommendations tailored to specific 
                                    geographic regions and climate conditions.
                                </p>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-12">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <div className="flex items-center space-x-2 mb-4 md:mb-0">
                                <span className="text-2xl">🌾</span>
                                <span className="text-xl font-bold">AgriInfo</span>
                            </div>
                            <p className="text-gray-400 text-center md:text-right">
                                Empowering farmers with data-driven agricultural insights
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}