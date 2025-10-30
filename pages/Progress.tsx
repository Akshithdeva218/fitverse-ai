
import React from 'react';
import ProgressRing from '../components/ProgressRing';
import { useUser } from '../context/UserContext';

const Progress: React.FC = () => {
  const { user } = useUser();
  const currentSteps = 8754;
  const currentCalories = 1560;

  const stepsPercentage = Math.min((currentSteps / user.goals.steps) * 100, 100);
  const caloriesPercentage = Math.min((currentCalories / user.goals.calories) * 100, 100);

  return (
    <div className="container mx-auto p-4 space-y-8 animate-fade-in text-center">
      <h2 className="text-3xl font-bold">Your Progress</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg flex flex-col items-center">
          <h3 className="text-xl font-semibold mb-4">Daily Steps</h3>
          <ProgressRing percentage={stepsPercentage} color="cyan" />
          <p className="mt-4 text-lg">
            <span className="font-bold">{currentSteps.toLocaleString()}</span> / {user.goals.steps.toLocaleString()}
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg flex flex-col items-center">
          <h3 className="text-xl font-semibold mb-4">Calories Burned</h3>
          <ProgressRing percentage={caloriesPercentage} color="pink" />
          <p className="mt-4 text-lg">
            <span className="font-bold">{currentCalories.toLocaleString()}</span> / {user.goals.calories.toLocaleString()}
          </p>
        </div>
      </div>
      
      <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg max-w-4xl mx-auto">
        <h3 className="text-xl font-semibold mb-4">Achievements</h3>
        <div className="flex justify-center gap-4 text-4xl">
            <span title="Early Bird: Workout before 8 AM">☀️</span>
            <span title="5-Day Streak">🔥</span>
            <span title="10k Steps">👟</span>
            <span className="opacity-30" title="New PR">🏆</span>
            <span className="opacity-30" title="Perfect Week">✅</span>
        </div>
      </div>
    </div>
  );
};

export default Progress;
