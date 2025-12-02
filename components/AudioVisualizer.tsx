import React from 'react';

interface AudioVisualizerProps {
  isActive: boolean;
  isPlaying: boolean;
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ isActive, isPlaying }) => {
  return (
    <div className={`flex items-center justify-center gap-1 h-12 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-1.5 bg-brick-500 rounded-full transition-all duration-150 ${
            isPlaying || isActive ? 'animate-[bounce_1s_infinite]' : 'h-1'
          }`}
          style={{
             height: isPlaying || isActive ? `${Math.random() * 20 + 10}px` : '4px',
             animationDelay: `${i * 0.1}s`
          }}
        ></div>
      ))}
    </div>
  );
};

export default AudioVisualizer;