import React, { useState } from 'react';
import { GeneratedPromptPackage } from '../utils/promptBuilder';
import { Copy, Check, Terminal, Sliders, Layers, Sparkles, Activity } from 'lucide-react';

interface PromptOutputProps {
  promptData: GeneratedPromptPackage;
}

type TabType = 'primary' | 'spanish' | 'tokens' | 'short';

export const PromptOutput: React.FC<PromptOutputProps> = ({ promptData }) => {
  const [activeTab, setActiveTab] = useState<TabType>('primary');
  const [copied, setCopied] = useState(false);

  const getActiveText = (): string => {
    switch (activeTab) {
      case 'primary':
        return promptData.primaryPrompt;
      case 'spanish':
        return promptData.spanishPrompt;
      case 'tokens':
        return promptData.structuredTokens;
      case 'short':
        return promptData.shortPrompt;
    }
  };

  const handleCopy = async () => {
    const textToCopy = getActiveText();
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div id="prompt-output-card" className="bg-[#09090B] border border-[#1F1F24] rounded-xl p-6 sm:p-8 shadow-xl space-y-5">
      {/* Header & Copy Icon */}
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-widest text-[#71717A]">
            Prompt Generado
          </label>
          <p className="text-xs text-[#52525B] mt-0.5">
            Sintetizado para Google Lyria & MusicFX
          </p>
        </div>

        {/* Small Icon Action */}
        <button
          type="button"
          id="copy-icon-quick-btn"
          onClick={handleCopy}
          className="p-2.5 rounded-lg bg-[#1F1F24] hover:bg-[#27272A] text-[#A78BFA] transition-colors"
          title="Copiar prompt actual"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      {/* Format Selector Tabs */}
      <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#16161D] border border-[#27272A] overflow-x-auto custom-scrollbar">
        <button
          type="button"
          id="tab-primary"
          onClick={() => setActiveTab('primary')}
          className={`flex-1 min-w-[125px] px-3 py-1.5 rounded-md text-xs font-medium transition-all text-center cursor-pointer ${
            activeTab === 'primary'
              ? 'bg-[#27272A] text-[#A78BFA] shadow-sm'
              : 'text-[#71717A] hover:text-[#D1D1D6]'
          }`}
        >
          Lyria Engine
        </button>
        <button
          type="button"
          id="tab-spanish"
          onClick={() => setActiveTab('spanish')}
          className={`flex-1 min-w-[100px] px-3 py-1.5 rounded-md text-xs font-medium transition-all text-center cursor-pointer ${
            activeTab === 'spanish'
              ? 'bg-[#27272A] text-[#A78BFA] shadow-sm'
              : 'text-[#71717A] hover:text-[#D1D1D6]'
          }`}
        >
          Español
        </button>
        <button
          type="button"
          id="tab-tokens"
          onClick={() => setActiveTab('tokens')}
          className={`flex-1 min-w-[100px] px-3 py-1.5 rounded-md text-xs font-medium transition-all text-center cursor-pointer ${
            activeTab === 'tokens'
              ? 'bg-[#27272A] text-[#A78BFA] shadow-sm'
              : 'text-[#71717A] hover:text-[#D1D1D6]'
          }`}
        >
          Tokens / Tags
        </button>
        <button
          type="button"
          id="tab-short"
          onClick={() => setActiveTab('short')}
          className={`flex-1 min-w-[85px] px-3 py-1.5 rounded-md text-xs font-medium transition-all text-center cursor-pointer ${
            activeTab === 'short'
              ? 'bg-[#27272A] text-[#A78BFA] shadow-sm'
              : 'text-[#71717A] hover:text-[#D1D1D6]'
          }`}
        >
          Corto
        </button>
      </div>

      {/* Main Prompt Display Area with Elegant Dark Vertical Gradient Stripe */}
      <div className="relative overflow-hidden bg-[#121217] border border-[#1F1F24] rounded-xl p-5 sm:p-6 text-[#D1D1D6] font-mono text-sm leading-relaxed select-text whitespace-pre-wrap break-words">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#A78BFA] to-[#6366F1]" />
        <div id="generated-prompt-box">
          {getActiveText()}
        </div>
      </div>

      {/* Primary CTA Button */}
      <button
        type="button"
        id="copy-prompt-btn"
        onClick={handleCopy}
        className="w-full bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] py-3.5 px-6 rounded-xl font-bold text-xs sm:text-sm tracking-widest uppercase text-white shadow-lg shadow-indigo-500/20 hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-emerald-300" />
            <span>¡Copiado al Portapapeles!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span>Copiar Prompt Lyria</span>
          </>
        )}
      </button>

      {/* Audio Specifications & Metadata */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <div className="p-3.5 rounded-lg bg-[#121217] border border-[#1F1F24] flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#16161D] border border-[#27272A] flex items-center justify-center text-[#A78BFA]">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-[#71717A] uppercase font-bold tracking-widest">
              Tempo Sugerido
            </div>
            <div className="text-sm font-semibold text-[#E0E0E6] font-mono">
              {promptData.suggestedBpm}
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-[#121217] border border-[#1F1F24] flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#16161D] border border-[#27272A] flex items-center justify-center text-[#A78BFA]">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-[#71717A] uppercase font-bold tracking-widest">
              Fidelidad
            </div>
            <div className="text-sm font-semibold text-[#E0E0E6]">
              Master 48kHz / 24-bit
            </div>
          </div>
        </div>
      </div>

      {/* Acoustic Vibe Tags */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center gap-1.5 text-xs text-[#71717A] font-medium">
          <Layers className="w-3.5 h-3.5 text-[#A78BFA]" />
          <span>Capas Acústicas Detectadas:</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {promptData.acousticVibe.map((tag, idx) => (
            <span
              key={idx}
              className="text-[11px] px-2.5 py-1 rounded-md bg-[#16161D] text-[#A78BFA] border border-[#27272A] font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Lyria Optimization Tips */}
      <div className="p-4 rounded-xl bg-[#121217] border border-[#1F1F24] space-y-1.5 text-xs text-[#71717A]">
        <div className="flex items-center gap-1.5 font-semibold text-[#A78BFA]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Recomendaciones para Google Lyria</span>
        </div>
        <ul className="list-disc list-inside space-y-1 text-[#71717A] pl-1">
          {promptData.tips.map((tip, idx) => (
            <li key={idx} className="leading-normal">
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom meta */}
      <div className="flex justify-between items-center text-[10px] text-[#52525B] uppercase tracking-tighter pt-1">
        <span>Formato: Texto Plano</span>
        <span>Listo para Google MusicFX</span>
      </div>
    </div>
  );
};
