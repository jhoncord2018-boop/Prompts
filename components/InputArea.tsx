import React, { useState, useRef, useEffect } from 'react';
import { LightningIcon, CheckIcon } from './Icon';

interface InputAreaProps {
  onSend: (text: string) => void;
  isLoading: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ onSend, isLoading }) => {
  const [text, setText] = useState('');
  const [isFastTrack, setIsFastTrack] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-grow logic
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [text]);

  const handleSend = () => {
    if (!text.trim() || isLoading) return;
    
    let finalMsg = text;
    if (isFastTrack) {
        finalMsg += " Yes, Code it.";
    }
    
    onSend(finalMsg);
    setText('');
    setIsFastTrack(false);
    
    // Reset height
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-gray-800 bg-cyber-900 p-4 relative">
        {/* Fast Track Toggle */}
        <div className="absolute right-4 -top-10 flex items-center space-x-2">
            <button
                onClick={() => setIsFastTrack(!isFastTrack)}
                className={`flex items-center px-3 py-1 rounded text-xs font-bold font-mono uppercase tracking-wider transition-all duration-300 border ${
                    isFastTrack 
                    ? 'bg-cyber-neon text-cyber-900 border-cyber-neon shadow-[0_0_10px_rgba(57,255,20,0.5)]' 
                    : 'bg-cyber-800 text-gray-400 border-gray-700 hover:border-gray-500'
                }`}
            >
                <span className="mr-2">{isFastTrack ? <CheckIcon/> : <LightningIcon/>}</span>
                Fast Track
            </button>
        </div>

      <div className="flex gap-4 items-end max-w-6xl mx-auto">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe your bot logic..."
          rows={6} // Default 6 rows high as per spec
          disabled={isLoading}
          className="flex-1 bg-cyber-800 text-gray-100 font-mono text-sm border border-gray-700 rounded p-4 focus:outline-none focus:border-cyber-neon resize-none min-h-[150px]"
        />
        <button
          onClick={handleSend}
          disabled={!text.trim() || isLoading}
          className="h-12 px-6 bg-cyber-neon hover:bg-green-400 disabled:bg-gray-800 disabled:text-gray-600 text-cyber-900 font-bold font-mono rounded transition-colors uppercase tracking-wider"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default InputArea;