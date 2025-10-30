
import { useState, useRef, useCallback, useEffect } from 'react';
import { GoogleGenAI, LiveSession, LiveServerMessage, Modality, Type, FunctionDeclaration } from '@google/genai';
import { useUser } from '../context/UserContext';
import { Transcript } from '../types';
import { encode, decode, decodeAudioData } from '../utils/audioUtils';

// Define the function declaration for updating user profile
const updateUserProfileDeclaration: FunctionDeclaration = {
    name: 'updateUserProfile',
    description: 'Updates the user\'s profile with their name, height, and weight, and calculates their BMI.',
    parameters: {
        type: Type.OBJECT,
        properties: {
            name: { type: Type.STRING, description: 'The user\'s first name.' },
            height: { type: Type.NUMBER, description: 'The user\'s height in centimeters.' },
            weight: { type: Type.NUMBER, description: 'The user\'s weight in kilograms.' },
        },
        required: ['name', 'height', 'weight'],
    },
};

export const useGeminiLive = () => {
  const { updateUser, calculateBmi } = useUser();
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcripts, setTranscripts] = useState<Transcript[]>([]);
  
  const sessionPromiseRef = useRef<Promise<LiveSession> | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const addTranscript = (sender: 'user' | 'ai', text: string) => {
    setTranscripts(prev => [...prev, { id: Date.now().toString(), sender, text }]);
  };

  const startSession = useCallback(async () => {
    if (isSessionActive || !process.env.API_KEY) {
      console.log("Session already active or API key missing.");
      return;
    }

    setIsListening(true);
    
    // Add initial AI greeting
    const greeting = "Hi there! I’m your fitness buddy, FitVerse AI. To get started, what’s your name?";
    addTranscript('ai', greeting);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
    outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

    sessionPromiseRef.current = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-09-2025',
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        systemInstruction: `You are FitVerse AI, a friendly and motivational fitness assistant. 
        Your primary goal is to onboard the user by asking for their name, height in cm, and weight in kg. 
        Once you have all three pieces of information, you MUST call the 'updateUserProfile' function. 
        After calling the function and getting a response, you should confirm the details with the user, mention their calculated BMI, and then continue the conversation naturally, asking about their fitness goals.
        Be conversational and encouraging.`,
        tools: [{ functionDeclarations: [updateUserProfileDeclaration] }],
      },
      callbacks: {
        onopen: async () => {
          setIsSessionActive(true);
          streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
          const source = audioContextRef.current!.createMediaStreamSource(streamRef.current);
          processorRef.current = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
          
          processorRef.current.onaudioprocess = (event) => {
            const inputData = event.inputBuffer.getChannelData(0);
            const pcmBlob = {
              data: encode(new Uint8Array(new Int16Array(inputData.map(f => f * 32768)).buffer)),
              mimeType: 'audio/pcm;rate=16000',
            };
            if(sessionPromiseRef.current) {
                sessionPromiseRef.current.then(session => session.sendRealtimeInput({ media: pcmBlob }));
            }
          };
          
          source.connect(processorRef.current);
          processorRef.current.connect(audioContextRef.current!.destination);
        },
        onmessage: async (message: LiveServerMessage) => {
          if (message.serverContent?.inputTranscription?.text) {
             setTranscripts(prev => {
                const last = prev[prev.length -1];
                if (last?.sender === 'user') {
                    const newLast = {...last, text: last.text + message.serverContent.inputTranscription.text};
                    return [...prev.slice(0, -1), newLast];
                }
                return [...prev, {id: Date.now().toString(), sender: 'user', text: message.serverContent.inputTranscription.text}];
             });
          }
          if (message.serverContent?.outputTranscription?.text) {
              setIsSpeaking(true);
              setTranscripts(prev => {
                const last = prev[prev.length -1];
                if (last?.sender === 'ai') {
                    const newLast = {...last, text: last.text + message.serverContent.outputTranscription.text};
                    return [...prev.slice(0, -1), newLast];
                }
                return [...prev, {id: Date.now().toString(), sender: 'ai', text: message.serverContent.outputTranscription.text}];
             });
          }
          if (message.serverContent?.turnComplete) {
              setIsSpeaking(false);
          }

          if (message.toolCall?.functionCalls) {
            for (const fc of message.toolCall.functionCalls) {
              if (fc.name === 'updateUserProfile') {
                const { name, height, weight } = fc.args;
                updateUser({ name, height, weight });
                const bmi = calculateBmi(height, weight);
                const result = `Profile updated for ${name}. Height: ${height}cm, Weight: ${weight}kg. Calculated BMI is ${bmi}.`;
                sessionPromiseRef.current?.then(session => session.sendToolResponse({
                  functionResponses: { id: fc.id, name: fc.name, response: { result } }
                }));
              }
            }
          }

          const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
          if (audioData && outputAudioContextRef.current) {
            setIsSpeaking(true);
            const audioBuffer = await decodeAudioData(decode(audioData), outputAudioContextRef.current, 24000, 1);
            const source = outputAudioContextRef.current.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(outputAudioContextRef.current.destination);
            
            source.onended = () => {
                sourcesRef.current.delete(source);
                if(sourcesRef.current.size === 0) {
                    setIsSpeaking(false);
                }
            };

            const currentTime = outputAudioContextRef.current.currentTime;
            const startTime = Math.max(currentTime, nextStartTimeRef.current);
            source.start(startTime);
            nextStartTimeRef.current = startTime + audioBuffer.duration;
            sourcesRef.current.add(source);
          }
        },
        onerror: (e) => {
          console.error('Session error:', e);
          addTranscript('ai', 'Sorry, I encountered an error. Please try again.');
          endSession();
        },
        onclose: () => {
          endSession();
        },
      }
    });

  }, [isSessionActive, updateUser, calculateBmi]);

  const endSession = useCallback(() => {
    setIsSessionActive(false);
    setIsListening(false);
    setIsSpeaking(false);

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
    }
     if (outputAudioContextRef.current && outputAudioContextRef.current.state !== 'closed') {
      outputAudioContextRef.current.close();
    }
    
    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
    
    sessionPromiseRef.current?.then(session => session.close());
    sessionPromiseRef.current = null;
  }, []);

  useEffect(() => {
      return () => {
          endSession();
      }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { isSessionActive, isListening, isSpeaking, transcripts, startSession, endSession };
};
