
import React from 'react';

const Settings: React.FC = () => {
    return (
        <div className="container mx-auto max-w-2xl p-4 animate-fade-in">
            <h2 className="text-3xl font-bold text-center mb-8">Settings</h2>
            <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                    <h3 className="text-xl font-semibold mb-4">Voice Assistant</h3>
                    <div className="flex items-center justify-between">
                        <label htmlFor="voice-tone" className="text-gray-300">Assistant Tone</label>
                        <select id="voice-tone" className="bg-indigo-900 border border-gray-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-cyan-400">
                            <option>Energetic</option>
                            <option>Calm</option>
                            <option>Motivational</option>
                        </select>
                    </div>
                </div>

                <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                    <h3 className="text-xl font-semibold mb-4">Connected Devices</h3>
                     <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span>Google Fit</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between">
                            <span>Fitbit</span>
                             <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" value="" className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                            </label>
                        </div>
                    </div>
                </div>

                 <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                    <h3 className="text-xl font-semibold mb-4">Privacy & Data</h3>
                    <div className="flex flex-col space-y-2">
                        <a href="#" className="text-cyan-400 hover:underline">Manage Your Data</a>
                        <a href="#" className="text-cyan-400 hover:underline">Privacy Policy</a>
                        <a href="#" className="text-red-400 hover:underline">Delete Account</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
