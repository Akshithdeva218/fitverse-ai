
import React from 'react';

interface WelcomeProps {
  onGetStarted: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onGetStarted }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center h-full animate-fade-in">
      <div className="flex items-center gap-4 mb-4">
        <i className="fa-solid fa-person-running text-6xl text-cyan-400"></i>
        <h1 className="text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-400">
          FitVerse AI
        </h1>
      </div>
      <p className="text-lg text-gray-300 max-w-md mb-8">
        Your personal AI-powered fitness and wellness companion. Let's start your journey to a healthier you.
      </p>
      <button
        onClick={onGetStarted}
        className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300"
      >
        Get Started
      </button>
    </div>
  );
};

export default Welcome;
