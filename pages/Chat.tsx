
import React, { useRef, useEffect } from 'react';
import FloatingMic from '../components/FloatingMic';
import { useGeminiLive } from '../hooks/useGeminiLive';
import ChatMessage from '../components/ChatMessage';

const Chat: React.FC = () => {
  const { isSessionActive, isListening, isSpeaking, transcripts, startSession, endSession } = useGeminiLive();
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcripts]);

  const handleMicClick = () => {
    if (isSessionActive) {
      endSession();
    } else {
      startSession();
    }
  };
  
  return (
    <div className="flex flex-col h-full flex-grow relative">
      <div className="flex-grow overflow-y-auto p-4 space-y-4 mb-24">
        {transcripts.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        <div ref={chatEndRef} />
      </div>

      <FloatingMic 
        isListening={isListening} 
        isSpeaking={isSpeaking}
        onClick={handleMicClick} 
      />
    </div>
  );
};

export default Chat;
