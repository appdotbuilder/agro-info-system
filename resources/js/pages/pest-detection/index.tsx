import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Pest {
    id: number;
    name: string;
    type: string;
    severity: string;
    symptoms: string;
    image_url: string | null;
}

interface Props {
    recentPests: Pest[];
    pestTypes: string[];
    [key: string]: unknown;
}

export default function PestDetectionIndex({ recentPests, pestTypes }: Props) {
    const [activeTab, setActiveTab] = useState<'upload' | 'chat'>('upload');
    const [chatMessage, setChatMessage] = useState('');
    const [chatHistory, setChatHistory] = useState<Array<{role: 'user' | 'bot', message: string}>>([]);

    const { data, setData, post, processing, errors, reset } = useForm({
        image: null as File | null,
        crop_type: '',
        symptoms: ''
    });

    const handleImageUpload = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('pest-detection.store'), {
            onSuccess: () => {
                reset();
            }
        });
    };

    const handleChatSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!chatMessage.trim()) return;

        const userMessage = chatMessage;
        setChatMessage('');
        setChatHistory(prev => [...prev, { role: 'user', message: userMessage }]);

        try {
            const response = await fetch('/api/pest-detection/search', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                },
                body: JSON.stringify({ query: userMessage })
            });

            const data = await response.json() as { pests?: Pest[], query: string };
            
            let botResponse = '';
            if (data.pests && data.pests.length > 0) {
                botResponse = `I found ${data.pests.length} potential matches for "${data.query}":\n\n`;
                data.pests.forEach((pest: Pest, index: number) => {
                    botResponse += `${index + 1}. **${pest.name}** (${pest.type})\n`;
                    botResponse += `   Severity: ${pest.severity}\n`;
                    botResponse += `   Symptoms: ${pest.symptoms}\n\n`;
                });
            } else {
                botResponse = `I couldn't find any specific matches for "${data.query}". Try describing the symptoms you're seeing, like "yellowing leaves" or "holes in leaves".`;
            }

            setChatHistory(prev => [...prev, { role: 'bot', message: botResponse }]);
        } catch {
            setChatHistory(prev => [...prev, { 
                role: 'bot', 
                message: 'Sorry, I encountered an error while searching. Please try again.' 
            }]);
        }
    };

    const getSeverityColor = (severity: string) => {
        const colors = {
            'critical': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
            'high': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
            'medium': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
            'low': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
        };
        return colors[severity as keyof typeof colors] || 'bg-gray-100 text-gray-800';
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

    return (
        <AppShell>
            <Head title="Pest Detection - AgriInfo" />
            
            <div className="max-w-7xl mx-auto p-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        🔍 AI-Powered Pest Detection
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300 max-w-3xl">
                        Upload photos of affected crops or chat with our AI to identify pests and diseases. 
                        Get instant recommendations for treatment and prevention.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Detection Interface */}
                    <div className="lg:col-span-2">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            {/* Tab Navigation */}
                            <div className="flex border-b border-gray-200 dark:border-gray-700">
                                <button
                                    onClick={() => setActiveTab('upload')}
                                    className={`flex-1 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                                        activeTab === 'upload'
                                            ? 'border-green-500 text-green-600 dark:text-green-400'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                    }`}
                                >
                                    📸 Image Upload
                                </button>
                                <button
                                    onClick={() => setActiveTab('chat')}
                                    className={`flex-1 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                                        activeTab === 'chat'
                                            ? 'border-green-500 text-green-600 dark:text-green-400'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                    }`}
                                >
                                    💬 AI Chatbot
                                </button>
                            </div>

                            {/* Image Upload Tab */}
                            {activeTab === 'upload' && (
                                <div className="p-6">
                                    <form onSubmit={handleImageUpload} className="space-y-6">
                                        {/* Image Upload Area */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Upload Image
                                            </label>
                                            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-green-400 dark:hover:border-green-500 transition-colors">
                                                <div className="text-4xl mb-4">📷</div>
                                                <p className="text-gray-600 dark:text-gray-400 mb-4">
                                                    Drag and drop an image of the affected crop, or click to select
                                                </p>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => setData('image', e.target.files?.[0] || null)}
                                                    className="block w-full text-sm text-gray-500 dark:text-gray-400
                                                        file:mr-4 file:py-2 file:px-4
                                                        file:rounded-lg file:border-0
                                                        file:text-sm file:font-medium
                                                        file:bg-green-50 file:text-green-700
                                                        hover:file:bg-green-100
                                                        dark:file:bg-green-900 dark:file:text-green-300"
                                                />
                                                {errors.image && (
                                                    <p className="text-red-500 text-sm mt-2">{errors.image}</p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Additional Information */}
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                    Crop Type (Optional)
                                                </label>
                                                <input
                                                    type="text"
                                                    value={data.crop_type}
                                                    onChange={(e) => setData('crop_type', e.target.value)}
                                                    placeholder="e.g., Tomato, Corn, Rice"
                                                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                    Observed Symptoms (Optional)
                                                </label>
                                                <input
                                                    type="text"
                                                    value={data.symptoms}
                                                    onChange={(e) => setData('symptoms', e.target.value)}
                                                    placeholder="e.g., yellowing leaves, holes"
                                                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                                                />
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={processing || !data.image}
                                            className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
                                        >
                                            {processing ? '🔄 Analyzing...' : '🔍 Identify Pest'}
                                        </button>
                                    </form>
                                </div>
                            )}

                            {/* AI Chatbot Tab */}
                            {activeTab === 'chat' && (
                                <div className="p-6">
                                    <div className="space-y-4">
                                        {/* Chat History */}
                                        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 h-80 overflow-y-auto">
                                            {chatHistory.length === 0 ? (
                                                <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                                                    <div className="text-4xl mb-4">🤖</div>
                                                    <p>Hi! I'm your AI pest detection assistant.</p>
                                                    <p className="text-sm mt-2">
                                                        Describe the symptoms you're seeing or ask about specific pests.
                                                    </p>
                                                </div>
                                            ) : (
                                                <div className="space-y-4">
                                                    {chatHistory.map((msg, index) => (
                                                        <div
                                                            key={index}
                                                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                                        >
                                                            <div
                                                                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                                                                    msg.role === 'user'
                                                                        ? 'bg-green-600 text-white'
                                                                        : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700'
                                                                }`}
                                                            >
                                                                <pre className="whitespace-pre-wrap text-sm font-sans">
                                                                    {msg.message}
                                                                </pre>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        {/* Chat Input */}
                                        <form onSubmit={handleChatSubmit} className="flex space-x-2">
                                            <input
                                                type="text"
                                                value={chatMessage}
                                                onChange={(e) => setChatMessage(e.target.value)}
                                                placeholder="Describe the pest symptoms you're seeing..."
                                                className="flex-1 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                                            />
                                            <button
                                                type="submit"
                                                disabled={!chatMessage.trim()}
                                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                                            >
                                                Send
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Recent Detections */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    📋 Common Pests
                                </h3>
                            </div>
                            <div className="p-6">
                                <div className="space-y-3">
                                    {recentPests.map((pest) => (
                                        <div
                                            key={pest.id}
                                            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                                            onClick={() => window.location.href = `/pest-detection/${pest.id}`}
                                        >
                                            <div className="flex items-center space-x-3">
                                                <span className="text-xl">
                                                    {getTypeEmoji(pest.type)}
                                                </span>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                        {pest.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                                                        {pest.type}
                                                    </p>
                                                </div>
                                            </div>
                                            <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(pest.severity)} font-medium`}>
                                                {pest.severity}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Pest Types */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    🏷️ Pest Categories
                                </h3>
                            </div>
                            <div className="p-6">
                                <div className="grid grid-cols-2 gap-2">
                                    {pestTypes.map((type) => (
                                        <div
                                            key={type}
                                            className="flex items-center space-x-2 p-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-sm"
                                        >
                                            <span>{getTypeEmoji(type)}</span>
                                            <span className="text-gray-700 dark:text-gray-300 capitalize">
                                                {type}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Tips */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    💡 Detection Tips
                                </h3>
                                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                                    <li>• Take clear, well-lit photos of affected areas</li>
                                    <li>• Include close-ups of symptoms and damage</li>
                                    <li>• Capture both upper and lower leaf surfaces</li>
                                    <li>• Note any insects or eggs visible</li>
                                    <li>• Describe patterns of damage distribution</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}