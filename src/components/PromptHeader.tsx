import React from 'react';
import { Music2 } from 'lucide-react';

export const PromptHeader: React.FC = () => {
  return (
    <header id="prompt-header" className="border-b border-[#1F1F24] bg-[#0F0F12]/95 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#16161D] border border-[#27272A] flex items-center justify-center text-[#A78BFA] shadow-inner">
            <Music2 className="w-5 h-5 text-[#A78BFA]" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 id="app-main-title" className="text-xl sm:text-2xl font-semibold tracking-tight bg-gradient-to-r from-[#A78BFA] to-[#6366F1] bg-clip-text text-transparent">
                Generador de Prompts Lyria
              </h1>
            </div>
            <p className="text-xs text-[#71717A] mt-0.5 uppercase tracking-[0.2em]">
              AI Music Synthesis Assistant
            </p>
          </div>
        </div>

        {/* Status indicators */}
        <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-[#71717A]">
          <span className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="hidden sm:inline">Sistema Activo</span>
          </span>
          <span className="border border-[#1F1F24] px-3 py-1 rounded text-[#71717A] font-mono text-[11px]">
            v2.4.0
          </span>
        </div>
      </div>
    </header>
  );
};
