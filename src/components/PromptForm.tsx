import React from 'react';
import { LyriaFormData, Proposito, Ritmo, DisenoVocal, IdiomaLetra } from '../types';
import {
  PROPOSITOS,
  GENEROS_Y_EPOCAS,
  RITMOS,
  DISENOS_VOCALES,
  IDIOMAS,
  PRESETS,
} from '../data/musicOptions';
import { InstrumentSelector } from './InstrumentSelector';
import { Sparkles, RotateCcw, Mic, Globe, Info } from 'lucide-react';

interface PromptFormProps {
  formData: LyriaFormData;
  onChange: (data: LyriaFormData) => void;
  onReset: () => void;
  onLoadPreset: (presetId: string) => void;
}

export const PromptForm: React.FC<PromptFormProps> = ({
  formData,
  onChange,
  onReset,
  onLoadPreset,
}) => {
  const isInstrumentalJingle = formData.proposito === 'Jingle instrumental';

  const updateField = <K extends keyof LyriaFormData>(key: K, value: LyriaFormData[K]) => {
    onChange({
      ...formData,
      [key]: value,
    });
  };

  return (
    <div id="lyria-prompt-form-card" className="bg-[#0F0F12] border border-[#1F1F24] rounded-xl p-6 sm:p-8 shadow-xl space-y-7">
      {/* Presets Quick Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#1F1F24]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#A78BFA]" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#71717A]">
            Plantillas Rápidas
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              id={`preset-btn-${preset.id}`}
              type="button"
              onClick={() => onLoadPreset(preset.id)}
              className="text-xs px-3 py-1.5 rounded-full bg-[#16161D] border border-[#27272A] text-[#71717A] hover:text-[#A78BFA] hover:border-[#6366F1] transition-all"
              title={preset.description}
            >
              {preset.name}
            </button>
          ))}
          <button
            type="button"
            id="reset-form-btn"
            onClick={onReset}
            className="flex items-center gap-1.5 text-xs text-[#71717A] hover:text-[#E0E0E6] px-2.5 py-1 rounded transition-colors ml-auto"
            title="Reiniciar formulario"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Limpiar</span>
          </button>
        </div>
      </div>

      <form id="lyria-config-form" className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-widest text-[#A78BFA] mb-3">
            Configuración de la Obra
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* 1. SELECT: Propósito */}
            <div className="space-y-2">
              <label
                htmlFor="select-proposito"
                className="block text-[11px] font-bold uppercase tracking-widest text-[#71717A]"
              >
                Propósito
              </label>
              <div className="relative">
                <select
                  id="select-proposito"
                  value={formData.proposito}
                  onChange={(e) => updateField('proposito', e.target.value as Proposito)}
                  className="w-full bg-[#16161D] border border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-[#E0E0E6] focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] outline-none transition-colors cursor-pointer"
                >
                  {PROPOSITOS.map((p) => (
                    <option key={p.value} value={p.value} className="bg-[#16161D] text-[#E0E0E6]">
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-xs text-[#71717A]">
                {PROPOSITOS.find((p) => p.value === formData.proposito)?.desc}
              </p>
            </div>

            {/* 2. SELECT (GROUPED): Género y Época */}
            <div className="space-y-2">
              <label
                htmlFor="select-genero-epoca"
                className="block text-[11px] font-bold uppercase tracking-widest text-[#71717A]"
              >
                Género y Época
              </label>
              <div className="relative">
                <select
                  id="select-genero-epoca"
                  value={formData.generoEpoca}
                  onChange={(e) => updateField('generoEpoca', e.target.value)}
                  className="w-full bg-[#16161D] border border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-[#E0E0E6] focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] outline-none transition-colors cursor-pointer"
                >
                  {GENEROS_Y_EPOCAS.map((group) => (
                    <optgroup
                      key={group.groupName}
                      label={group.groupName}
                      className="bg-[#0F0F12] text-[#A78BFA] font-semibold"
                    >
                      {group.options.map((option) => (
                        <option
                          key={option.value}
                          value={option.value}
                          className="bg-[#16161D] text-[#E0E0E6] font-normal"
                        >
                          {option.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* 3. SELECT: Ritmo & Idioma Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label
              htmlFor="select-ritmo"
              className="block text-[11px] font-bold uppercase tracking-widest text-[#71717A]"
            >
              Ritmo
            </label>
            <div className="relative">
              <select
                id="select-ritmo"
                value={formData.ritmo}
                onChange={(e) => updateField('ritmo', e.target.value as Ritmo)}
                className="w-full bg-[#16161D] border border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-[#E0E0E6] focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] outline-none transition-colors cursor-pointer"
              >
                {RITMOS.map((r) => (
                  <option key={r.value} value={r.value} className="bg-[#16161D] text-[#E0E0E6]">
                    {r.label} — {r.cadence}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-[#71717A]">
              {RITMOS.find((r) => r.value === formData.ritmo)?.desc}
            </p>
          </div>

          {!isInstrumentalJingle && (
            <div className="space-y-2" id="idioma-letra-field">
              <label
                htmlFor="select-idioma"
                className="text-[11px] font-bold uppercase tracking-widest text-[#71717A] flex items-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>Idioma de la letra</span>
              </label>
              <div className="relative">
                <select
                  id="select-idioma"
                  value={formData.idiomaLetra}
                  onChange={(e) => updateField('idiomaLetra', e.target.value as IdiomaLetra)}
                  className="w-full bg-[#16161D] border border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-[#E0E0E6] focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] outline-none transition-colors cursor-pointer"
                >
                  {IDIOMAS.map((item) => (
                    <option key={item.value} value={item.value} className="bg-[#16161D] text-[#E0E0E6]">
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-xs text-[#71717A]">
                Idioma para articulación vocal en Lyria.
              </p>
            </div>
          )}
        </div>

        {/* 4. MULTI-SELECT (MAX 3): Instrumentos */}
        <InstrumentSelector
          selected={formData.instrumentos}
          onChange={(newInstruments) => updateField('instrumentos', newInstruments)}
        />

        {/* Conditional Group: If 'Jingle instrumental' is NOT selected */}
        {!isInstrumentalJingle ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {/* 5. SELECT: Diseño Vocal */}
            <div className="space-y-2" id="diseno-vocal-field">
              <label
                htmlFor="select-diseno-vocal"
                className="text-[11px] font-bold uppercase tracking-widest text-[#71717A] flex items-center gap-1.5"
              >
                <Mic className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>Diseño Vocal</span>
              </label>
              <div className="relative">
                <select
                  id="select-diseno-vocal"
                  value={formData.disenoVocal}
                  onChange={(e) => updateField('disenoVocal', e.target.value as DisenoVocal)}
                  className="w-full bg-[#16161D] border border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-[#E0E0E6] focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] outline-none transition-colors cursor-pointer"
                >
                  {DISENOS_VOCALES.map((v) => (
                    <option key={v.value} value={v.value} className="bg-[#16161D] text-[#E0E0E6]">
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-xs text-[#71717A]">
                {DISENOS_VOCALES.find((v) => v.value === formData.disenoVocal)?.desc}
              </p>
            </div>
          </div>
        ) : (
          <div
            id="instrumental-notice"
            className="p-4 rounded-xl bg-[#121217] border border-[#1F1F24] flex items-start gap-3 text-xs text-[#71717A]"
          >
            <Info className="w-4 h-4 text-[#A78BFA] mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-[#E0E0E6]">Modo Jingle Instrumental Activo</p>
              <p className="text-[#71717A] mt-0.5">
                Las opciones de "Diseño Vocal" e "Idioma de la letra" se ocultan automáticamente para producir una pista puramente instrumental para marcas.
              </p>
            </div>
          </div>
        )}

        {/* 7. TEXTAREA: Tema o Letra */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="textarea-tema-letra"
              className="block text-[11px] font-bold uppercase tracking-widest text-[#71717A]"
            >
              Tema o Letra
            </label>
            <span className="text-[11px] font-mono text-[#52525B]">
              {formData.temaLetra.length} caracteres
            </span>
          </div>
          <textarea
            id="textarea-tema-letra"
            rows={3}
            value={formData.temaLetra}
            onChange={(e) => updateField('temaLetra', e.target.value)}
            placeholder={
              isInstrumentalJingle
                ? 'Describe la identidad de marca, emoción o propósito comercial (ej: Startup tecnológica que transmite agilidad y modernidad...)'
                : formData.proposito === 'Jingle cantado'
                ? 'Escribe el slogan, gancho o letra comercial (ej: Despierta cada mañana con Café Real, el sabor que te llena de energía...)'
                : 'Describe el sentimiento o pega la letra aquí (ej: Una puesta de sol en la ciudad, nostalgia urbana con un toque de esperanza futurista...)'
            }
            className="w-full bg-[#16161D] border border-[#27272A] rounded-lg px-4 py-3 text-sm text-[#E0E0E6] placeholder-[#52525B] focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] outline-none resize-none h-28 transition-colors"
          />
        </div>
      </form>
    </div>
  );
};
