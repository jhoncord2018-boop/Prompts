import React, { useEffect, useState } from 'react';

interface KeySelectorProps {
  onKeySelected: (key: string) => void;
}

export const KeySelector: React.FC<KeySelectorProps> = ({ onKeySelected }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if key is already in env (passed from outer context if any)
    const envKey = process.env.API_KEY;
    if (envKey) {
      onKeySelected(envKey);
      return;
    }

    // Check Google AI Studio selection
    const checkSelection = async () => {
      if (window.aistudio) {
        setLoading(true);
        try {
          const hasKey = await window.aistudio.hasSelectedApiKey();
          if (hasKey && process.env.API_KEY) {
            onKeySelected(process.env.API_KEY);
          }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
      }
    };
    checkSelection();
  }, [onKeySelected]);

  const handleSelectKey = async () => {
    setLoading(true);
    setError(null);
    try {
      if (window.aistudio) {
        await window.aistudio.openSelectKey();
        // Assume success if no error thrown, the key will be injected into process.env.API_KEY
        if (process.env.API_KEY) {
           onKeySelected(process.env.API_KEY);
        } else {
            // Fallback: reload might be needed in some environments, but we'll try to check again
             const hasKey = await window.aistudio.hasSelectedApiKey();
             if(hasKey && process.env.API_KEY) {
                 onKeySelected(process.env.API_KEY);
             } else {
                 setError("Key selection not confirmed. Please try again.");
             }
        }
      } else {
        setError("AI Studio environment not detected.");
      }
    } catch (err: any) {
        if (err.message && err.message.includes("Requested entity was not found")) {
             setError("Project not found. Please select a valid project.");
        } else {
             setError("Failed to select key. Please try again.");
        }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-cyber-800 border border-cyber-neon/50 p-8 rounded-lg shadow-2xl max-w-md w-full text-center">
        <h2 className="text-2xl font-mono font-bold text-cyber-neon mb-4">AUTHENTICATION REQUIRED</h2>
        <p className="text-gray-300 mb-6 font-mono text-sm">
          Access to the Architect requires a valid API Key from Google AI Studio.
        </p>
        
        <div className="mb-6">
             <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 underline text-xs font-mono">
                Read Billing Documentation
            </a>
        </div>

        {error && (
            <div className="mb-4 p-2 bg-red-900/30 border border-red-500 text-red-300 text-xs font-mono rounded">
                {error}
            </div>
        )}

        <button
          onClick={handleSelectKey}
          disabled={loading}
          className="w-full bg-cyber-neon hover:bg-green-400 text-cyber-900 font-bold py-3 px-6 rounded transition-all duration-200 uppercase tracking-widest font-mono disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'CONNECTING...' : 'SELECT API KEY'}
        </button>
      </div>
    </div>
  );
};