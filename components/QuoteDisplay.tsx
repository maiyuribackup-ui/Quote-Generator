import React, { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';

interface QuoteDisplayProps {
  text: string;
  isStreaming: boolean;
  source: 'Live Voice' | 'Generator' | 'Intro';
}

const QuoteDisplay: React.FC<QuoteDisplayProps> = ({ text, isStreaming, source }) => {
  const [displayText, setDisplayText] = useState(text);

  // Update display text when prop changes
  useEffect(() => {
    setDisplayText(text);
  }, [text]);

  return (
    <div className="relative w-full max-w-2xl mx-auto my-8 perspective-1000">
      {/* Decorative background elements */}
      <div className="absolute -top-4 -left-4 w-16 h-16 border-t-4 border-l-4 border-brick-300 rounded-tl-3xl opacity-60"></div>
      <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-4 border-r-4 border-brick-300 rounded-br-3xl opacity-60"></div>
      
      <div className={`bg-white rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden transition-all duration-500 min-h-[340px] flex flex-col justify-center items-center text-center border border-gray-100
        ${isStreaming ? 'shadow-brick-200 ring-2 ring-brick-100' : 'hover:shadow-2xl hover:translate-y-[-2px]'}
      `}>
        {/* Top gradient bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brick-500 via-brick-600 to-brick-500"></div>
        
        {/* Background Watermark */}
        <Quote className="text-brick-50 w-32 h-32 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -scale-x-100 opacity-80" />
        
        <div className="relative z-10 w-full">
          <div className="mb-6 opacity-80">
            <Quote className="w-8 h-8 text-brick-400 mx-auto transform -scale-x-100" />
          </div>

          <p className={`font-serif text-3xl md:text-4xl text-gray-800 leading-tight mb-8 transition-opacity duration-300 
            ${isStreaming ? 'animate-pulse' : 'opacity-100'}
          `}>
            {displayText}
          </p>
          
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-brick-400"></div>
            <span className="text-xs font-bold text-brick-600 uppercase tracking-[0.2em]">
              {source === 'Intro' ? 'Welcome' : 'Maiyuri Bricks'}
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-brick-400"></div>
          </div>
        </div>

        {/* Live Indicator Badge */}
        {source === 'Live Voice' && (
           <div className={`absolute bottom-4 right-6 flex items-center gap-2 transition-opacity duration-300 ${isStreaming ? 'opacity-100' : 'opacity-70'}`}>
             <span className="flex h-2 w-2 relative">
               <span className={`absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 ${isStreaming ? 'animate-ping' : ''}`}></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
             </span>
             <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wide">Live Session</span>
           </div>
        )}
      </div>
    </div>
  );
};

export default QuoteDisplay;