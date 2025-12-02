import React, { useState, useCallback, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Mic, MicOff, Sparkles, AlertCircle, MapPin, Mail } from 'lucide-react';

import Header from './components/Header';
import QuoteDisplay from './components/QuoteDisplay';
import AudioVisualizer from './components/AudioVisualizer';
import { useGeminiLive } from './hooks/useGeminiLive';
import { ConnectionState } from './types';

const INITIAL_QUOTE = "Building dreams one brick at a time. The strongest foundations begin with Maiyuri.";

const App: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState<string>(INITIAL_QUOTE);
  const [quoteSource, setQuoteSource] = useState<'Live Voice' | 'Generator' | 'Intro'>('Intro');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Ref to avoid infinite loop in hook callback
  const transcriptBuffer = useRef("");

  const handleTranscriptUpdate = useCallback((transcript: string, isUser: boolean) => {
    if (!isUser) {
      // It's the model speaking. Update the display dynamically.
      setCurrentQuote(transcript); 
      setQuoteSource('Live Voice');
    }
  }, []);

  const { connect, disconnect, connectionState, error, isPlaying } = useGeminiLive({
    onTranscriptUpdate: handleTranscriptUpdate
  });

  const handleGenerateTextQuote = async () => {
    if (connectionState === ConnectionState.CONNECTED) {
      disconnect();
    }
    
    setIsGenerating(true);
    setQuoteSource('Generator');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: "Generate a short, inspiring, sturdy, and construction-themed quote for 'Maiyuri Interlock Bricks'. Just the quote text, no quotation marks.",
      });
      
      const text = response.text;
      if (text) {
        setCurrentQuote(text.trim());
      }
    } catch (e) {
      console.error(e);
      setCurrentQuote("Strength comes from within. (Error generating quote)");
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleLiveConnection = () => {
    if (connectionState === ConnectionState.CONNECTED || connectionState === ConnectionState.CONNECTING) {
      disconnect();
    } else {
      connect();
      setQuoteSource('Live Voice');
      setCurrentQuote("Hello! I'm your Maiyuri Bricks assistant. How can I help you today?");
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-brick-50/50">
      <div className="fixed inset-0 brick-pattern pointer-events-none z-0"></div>
      
      <Header />
      
      <main className="flex-grow flex flex-col items-center justify-center p-4 relative z-10 max-w-5xl mx-auto w-full">
        
        {/* Main Display Area */}
        <QuoteDisplay 
          text={currentQuote} 
          isStreaming={isPlaying} 
          source={quoteSource} 
        />

        {/* Controls */}
        <div className="w-full max-w-md space-y-6 mt-8">
          
          {/* Status Indicator for Live Mode */}
          <div className="h-16 flex items-center justify-center transition-all duration-300">
             <AudioVisualizer 
                isActive={connectionState === ConnectionState.CONNECTED} 
                isPlaying={isPlaying}
             />
          </div>

          <div className="grid grid-cols-2 gap-4">
             {/* Text Generation Button */}
             <button
                onClick={handleGenerateTextQuote}
                disabled={isGenerating || connectionState === ConnectionState.CONNECTING}
                className="group relative flex flex-col items-center justify-center p-6 bg-white border-2 border-gray-200 rounded-2xl hover:border-brick-400 hover:shadow-lg transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
             >
                <div className="bg-brick-50 text-brick-600 p-3 rounded-full mb-3 group-hover:bg-brick-100 transition-colors">
                  <Sparkles size={24} className={isGenerating ? "animate-spin" : ""} />
                </div>
                <span className="font-semibold text-gray-700">New Quote</span>
                <span className="text-xs text-gray-400 mt-1">Instant Text</span>
             </button>

             {/* Live Voice Button */}
             <button
                onClick={toggleLiveConnection}
                disabled={connectionState === ConnectionState.CONNECTING}
                className={`group relative flex flex-col items-center justify-center p-6 border-2 rounded-2xl transition-all duration-300 active:scale-95 disabled:opacity-50 ${
                  connectionState === ConnectionState.CONNECTED 
                    ? 'bg-brick-50 border-brick-500 shadow-inner' 
                    : 'bg-white border-gray-200 hover:border-brick-400 hover:shadow-lg'
                }`}
             >
                <div className={`p-3 rounded-full mb-3 transition-colors ${
                  connectionState === ConnectionState.CONNECTED 
                    ? 'bg-brick-600 text-white animate-pulse' 
                    : 'bg-gray-100 text-gray-600 group-hover:bg-brick-100 group-hover:text-brick-600'
                }`}>
                  {connectionState === ConnectionState.CONNECTED ? <MicOff size={24} /> : <Mic size={24} />}
                </div>
                <span className="font-semibold text-gray-700">
                  {connectionState === ConnectionState.CONNECTED ? 'End Chat' : 'Voice Chat'}
                </span>
                <span className="text-xs text-gray-400 mt-1">Interactive Audio</span>
             </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center justify-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg text-sm">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}
          
          <p className="text-center text-gray-400 text-sm mt-4">
            Try asking: <span className="italic">"Where are you located?"</span> or <span className="italic">"Give me a quote about strength"</span>
          </p>

        </div>
      </main>

      <footer className="w-full bg-white border-t border-gray-200 py-8 relative z-10">
        <div className="max-w-4xl mx-auto px-4 grid md:grid-cols-2 gap-6 text-sm text-gray-600">
          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-gray-900 mb-1">Maiyuri Interlock Bricks</h3>
            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-brick-500 shrink-0" />
              <p>1/303, GNT Road, Padiyanallur<br/>Redhills, Chennai, Tamil Nadu 600052</p>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} className="text-brick-500 shrink-0" />
              <a href="mailto:maiyuribricks@gmail.com" className="hover:text-brick-600">maiyuribricks@gmail.com</a>
            </div>
          </div>
          <div className="flex flex-col items-start md:items-end justify-end gap-1">
             <p className="font-medium text-gray-900">Powered by Gemini 2.5</p>
             <p>&copy; {new Date().getFullYear()} Maiyuri Bricks.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;