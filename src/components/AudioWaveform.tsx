import React from 'react';
import { Ritmo } from '../types';

interface AudioWaveformProps {
  ritmo: Ritmo;
}

export const AudioWaveform: React.FC<AudioWaveformProps> = ({ ritmo }) => {
  // Define bar heights and animation speeds based on rhythm
  const getSpeed = () => {
    switch (ritmo) {
      case 'Atmosférico':
        return 'duration-[2200ms]';
      case 'Balada':
        return 'duration-[1800ms]';
      case 'Groove':
        return 'duration-[1200ms]';
      case 'Bailable':
        return 'duration-[800ms]';
      case 'Frenético':
        return 'duration-[450ms]';
    }
  };

  const heights = [
    'h-2.5 group-hover:h-5',
    'h-4 group-hover:h-7',
    'h-2 group-hover:h-4',
    'h-6 group-hover:h-8',
    'h-3.5 group-hover:h-6',
    'h-7 group-hover:h-9',
    'h-4.5 group-hover:h-7',
    'h-2.5 group-hover:h-5',
    'h-5 group-hover:h-8',
    'h-3 group-hover:h-6',
  ];

  return (
    <div
      id="audio-waveform-container"
      className="flex items-center gap-2 h-9 px-3.5 rounded-lg bg-[#16161D] border border-[#27272A] group"
      title={`Visualizador de cadencia: ${ritmo}`}
    >
      <span className="text-[10px] font-bold uppercase tracking-widest text-[#71717A] hidden sm:inline">
        CADENCIA
      </span>
      <div className="flex items-center gap-1 h-full">
        {heights.map((hClass, idx) => (
          <span
            key={idx}
            className={`w-1 rounded-full bg-[#A78BFA] transition-all ${getSpeed()} ${hClass}`}
            style={{
              animationDelay: `${idx * 100}ms`,
            }}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-[#A78BFA] ml-1 font-mono tracking-tight">
        {ritmo}
      </span>
    </div>
  );
};
