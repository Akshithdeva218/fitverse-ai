
import React from 'react';
import { MicrophoneIcon } from './icons';

interface FloatingMicProps {
  isListening: boolean;
  isSpeaking: boolean;
  onClick: () => void;
}

const FloatingMic: React.FC<FloatingMicProps> = ({ isListening, isSpeaking, onClick }) => {
  const getMicStateClasses = () => {
    if (isSpeaking) {
      return 'bg-purple-500 animate-pulse'; // AI is speaking
    }
    if (isListening) {
      return 'bg-red-500 animate-pulse'; // User is speaking / listening
    }
    return 'bg-cyan-500 hover:bg-cyan-400'; // Idle
  };

  return (
    <div className="fixed bottom-8 right-1/2 translate-x-1/2 z-50">
      <button
        onClick={onClick}
        className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 transform hover:scale-110 ${getMicStateClasses()}`}
      >
        <MicrophoneIcon className="w-10 h-10" />
      </button>
    </div>
  );
};

export default FloatingMic;
