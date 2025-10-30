
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const weeklyStepsData = [
  { name: 'Mon', steps: 4300 },
  { name: 'Tue', steps: 6500 },
  { name: 'Wed', steps: 5000 },
  { name: 'Thu', steps: 7800 },
  { name: 'Fri', steps: 9200 },
  { name: 'Sat', steps: 12000 },
  { name: 'Sun', steps: 3400 },
];

const sleepData = [
    { name: 'Mon', hours: 6.5 },
    { name: 'Tue', hours: 7 },
    { name: 'Wed', hours: 8 },
    { name: 'Thu', hours: 6 },
    { name: 'Fri', hours: 7.5 },
    { name: 'Sat', hours: 8.5 },
    { name: 'Sun', hours: 7 },
];


const Activity: React.FC = () => {
    return (
        <div className="container mx-auto p-4 space-y-8 animate-fade-in">
            <h2 className="text-3xl font-bold text-center mb-6">Your Activity</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
                    <p className="text-gray-300">Steps Today</p>
                    <p className="text-3xl font-bold text-cyan-400">8,754</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
                    <p className="text-gray-300">Calories Burned</p>
                    <p className="text-3xl font-bold text-pink-400">432</p>
                </div>
                 <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
                    <p className="text-gray-300">Distance</p>
                    <p className="text-3xl font-bold text-green-400">6.2 km</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
                    <p className="text-gray-300">Active Time</p>
                    <p className="text-3xl font-bold text-yellow-400">1h 15m</p>
                </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Weekly Steps</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={weeklyStepsData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.2)" />
                        <XAxis dataKey="name" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', border: 'none' }} />
                        <Legend />
                        <Bar dataKey="steps" fill="#22d3ee" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Sleep Analysis</h3>
                 <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={sleepData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.2)" />
                        <XAxis dataKey="name" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', border: 'none' }} />
                        <Legend />
                        <Line type="monotone" dataKey="hours" stroke="#a78bfa" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Activity;
