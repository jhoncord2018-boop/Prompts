import React, { useRef, useEffect } from 'react';
import { Message } from '../types';

interface ChatAreaProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatArea: React.FC<ChatAreaProps> = ({ messages, isLoading }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`max-w-[85%] md:max-w-[75%] rounded-lg p-4 font-mono text-sm md:text-base leading-relaxed whitespace-pre-wrap shadow-lg ${
              msg.role === 'user'
                ? 'bg-cyber-800 text-gray-200 border border-gray-700'
                : msg.isError 
                    ? 'bg-red-900/20 text-red-400 border border-red-800'
                    : 'bg-cyber-900 text-cyber-neon border border-cyber-neon/30'
            }`}
          >
            {msg.role === 'model' && <div className="text-xs text-cyber-neon/50 mb-2 uppercase tracking-widest font-bold">Architect</div>}
            {msg.role === 'user' && <div className="text-xs text-gray-500 mb-2 uppercase tracking-widest font-bold text-right">User</div>}
            {msg.text}
          </div>
        </div>
      ))}
      {isLoading && (
        <div className="flex justify-start animate-pulse">
           <div className="bg-cyber-900 border border-cyber-neon/30 rounded-lg p-4 font-mono text-xs text-cyber-neon/70">
             Analyzing architecture...
           </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatArea;