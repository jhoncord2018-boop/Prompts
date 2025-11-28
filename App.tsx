import React, { useState, useEffect, useCallback } from 'react';
import ChatArea from './components/ChatArea';
import InputArea from './components/InputArea';
import Sidebar from './components/Sidebar';
import { KeySelector } from './components/KeySelector';
import { Message } from './types';
import { initializeGemini, sendMessageToGemini } from './services/geminiService';

const App: React.FC = () => {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Initialize chat when API key is available
  useEffect(() => {
    if (apiKey) {
      initializeGemini(apiKey);
      // Start the conversation
      handleSendMessage("Hello Architect, I am ready to start.", true); 
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiKey]);

  const handleKeySelected = (key: string) => {
    setApiKey(key);
  };

  const handleSendMessage = useCallback(async (text: string, hidden: boolean = false) => {
    const newMessage: Message = {
      role: 'user',
      text: text,
      id: Date.now().toString(),
    };

    if (!hidden) {
        setMessages((prev) => [...prev, newMessage]);
    }
    
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(text);
      const responseMessage: Message = {
        role: 'model',
        text: responseText,
        id: (Date.now() + 1).toString(),
      };
      setMessages((prev) => [...prev, responseMessage]);
    } catch (error) {
      const errorMessage: Message = {
        role: 'system',
        text: 'Error connecting to the Architect. Please try again.',
        id: (Date.now() + 1).toString(),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSidebarAction = (action: string) => {
    handleSendMessage(action);
    setSidebarOpen(false); // Close sidebar on mobile after action
  };

  if (!apiKey) {
    return <KeySelector onKeySelected={handleKeySelected} />;
  }

  return (
    <div className="flex h-screen bg-cyber-900 text-gray-200 overflow-hidden font-sans">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-cyber-900 border-b border-gray-800 z-20 p-4 flex justify-between items-center">
        <h1 className="text-cyber-neon font-mono font-bold">ARCHITECT_AI</h1>
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-gray-400 hover:text-white"
        >
          {sidebarOpen ? 'CLOSE' : 'MENU'}
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col pt-14 md:pt-0 relative z-0">
        <ChatArea messages={messages} isLoading={isLoading} />
        <InputArea onSend={(text) => handleSendMessage(text)} isLoading={isLoading} />
      </div>

      {/* Right Sidebar */}
      <div className={`
        fixed inset-y-0 right-0 z-30 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <Sidebar onAction={handleSidebarAction} className="h-full" />
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;