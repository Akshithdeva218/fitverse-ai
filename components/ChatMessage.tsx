
import React from 'react';
import { Transcript } from '../types';

interface ChatMessageProps {
  message: Transcript;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isAI = message.sender === 'ai';

  return (
    <div className={`flex items-start gap-3 my-2 ${isAI ? 'justify-start' : 'justify-end'}`}>
      {isAI && (
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center flex-shrink-0">
            <i className="fa-solid fa-robot text-white text-xl"></i>
        </div>
      )}
      <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${isAI ? 'bg-indigo-800 rounded-tl-none' : 'bg-blue-600 rounded-br-none'}`}>
        <p className="text-white text-sm leading-relaxed">{message.text}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
