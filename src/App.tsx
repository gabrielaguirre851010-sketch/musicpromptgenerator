import React, { useState, useMemo } from 'react';
import { LyriaFormData, Proposito, Ritmo, DisenoVocal, IdiomaLetra } from './types';
import { PRESETS } from './data/musicOptions';
import { buildLyriaPrompts } from './utils/promptBuilder';
import { PromptHeader } from './components/PromptHeader';
import { PromptForm } from './components/PromptForm';
import { PromptOutput } from './components/PromptOutput';
import { AudioWaveform } from './components/AudioWaveform';
import { Music, Radio, Sparkles, MessageCircle } from 'lucide-react';

const INITIAL_STATE: LyriaFormData = {
  proposito: 'Obra artística',
  generoEpoca: 'synthpop-80s',
  ritmo: 'Bailable',
  instrumentos: ['analog-synths', '808s', 'drum-machine'],
  disenoVocal: 'Female',
  idiomaLetra: 'Español',
  temaLetra: 'Un viaje nocturno por una autopista iluminada por neones, buscando libertad y recuerdos olvidados.',
};

export default function App() {
  const [formData, setFormData] = useState<LyriaFormData>(INITIAL_STATE);

  // Derive generated prompt in real time
  const promptPackage = useMemo(() => {
    return buildLyriaPrompts(formData);
  }, [formData]);

  const handleReset = () => {
    setFormData({
      proposito: 'Obra artística',
      generoEpoca: 'synthpop-80s',
      ritmo: 'Groove',
      instrumentos: ['acoustic-guitar'],
      disenoVocal: 'Female',
      idiomaLetra: 'Español',
      temaLetra: '',
    });
  };

  const handleLoadPreset = (presetId: string) => {
    const preset = PRESETS.find((p) => p.id === presetId);
    if (preset) {
      setFormData((prev) => ({
        ...prev,
        ...preset.data,
      } as LyriaFormData));
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F12] text-[#E0E0E6] flex flex-col selection:bg-[#6366F1]/30 selection:text-[#A78BFA]">
      {/* Header */}
      <PromptHeader />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Context bar / Quick overview */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#121217] border border-[#1F1F24]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#16161D] border border-[#27272A] flex items-center justify-center text-[#A78BFA]">
              <Radio className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-[#71717A]">Configuración Activa</div>
              <div className="text-sm font-semibold text-[#E0E0E6] flex items-center gap-2">
                <span>{formData.proposito}</span>
                <span className="text-[#3F3F46]">•</span>
                <span className="text-[#A78BFA]">
                  {formData.instrumentos.length} {formData.instrumentos.length === 1 ? 'instrumento' : 'instrumentos'}
                </span>
                {formData.proposito !== 'Jingle instrumental' && (
                  <>
                    <span className="text-[#3F3F46]">•</span>
                    <span className="text-[#D1D1D6]">Voz {formData.disenoVocal}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <AudioWaveform ritmo={formData.ritmo} />
          </div>
        </div>

        {/* 2-Column Responsive Layout: Form on left, Generated Output on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Form Controls (7 cols) */}
          <section className="lg:col-span-7 space-y-3" aria-label="Formulario de configuración">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#A78BFA] flex items-center gap-2">
                <Music className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>Parámetros Musicales</span>
              </h2>
              <span className="text-xs text-[#52525B]">
                Optimizado para Lyria
              </span>
            </div>

            <PromptForm
              formData={formData}
              onChange={setFormData}
              onReset={handleReset}
              onLoadPreset={handleLoadPreset}
            />
          </section>

          {/* Right Column: Output Prompt Preview & Audio Specs (5 cols) */}
          <section className="lg:col-span-5 space-y-3 lg:sticky lg:top-24" aria-label="Resultado del prompt">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#A78BFA] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>Prompt Final</span>
              </h2>
              <span className="text-xs text-[#A78BFA]/80 font-mono">
                Sincronización en tiempo real
              </span>
            </div>

            <PromptOutput promptData={promptPackage} />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1F1F24] bg-[#0F0F12] py-5 text-center text-xs text-[#52525B]">
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>Generador de Prompts Lyria — Optimizado para arquitectura musical de Google Lyria, MusicFX y SynthID</span>
          <span className="text-[#3F3F46]">•</span>
          <a
            href="https://wa.me/573125936836?text=Hola%20@dougnerio"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#F9F5EF] underline decoration-[#FFC033] decoration-2 underline-offset-[6px] hover:text-[#FFC033] transition-colors inline-flex items-center gap-1.5"
            title="Contactar a @dougnerio en WhatsApp (+57 312 593 6836)"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#FFC033]" strokeWidth={1.75} />
            <span>desarrollado por @dougnerio</span>
          </a>
        </p>
      </footer>
    </div>
  );
}
