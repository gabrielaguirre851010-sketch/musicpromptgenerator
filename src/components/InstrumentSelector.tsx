import React from 'react';
import { INSTRUMENTOS_DISPONIBLES } from '../data/musicOptions';
import { Check, Plus, AlertCircle, X } from 'lucide-react';

interface InstrumentSelectorProps {
  selected: string[];
  onChange: (instruments: string[]) => void;
}

export const InstrumentSelector: React.FC<InstrumentSelectorProps> = ({
  selected,
  onChange,
}) => {
  const maxAllowed = 3;
  const isMaxReached = selected.length >= maxAllowed;

  const toggleInstrument = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((item) => item !== id));
    } else {
      if (selected.length < maxAllowed) {
        onChange([...selected, id]);
      }
    }
  };

  const removeInstrument = (id: string) => {
    onChange(selected.filter((item) => item !== id));
  };

  return (
    <div id="instrument-selector-container" className="space-y-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor="instrumentos-selector"
          className="block text-[11px] font-bold uppercase tracking-widest text-[#A78BFA]"
        >
          Instrumentación (Máx 3)
        </label>
        <span
          id="instrument-counter-badge"
          className={`text-[11px] font-mono px-2.5 py-0.5 rounded border ${
            isMaxReached
              ? 'bg-[#6366F120] text-[#A78BFA] border-[#6366F1]'
              : 'bg-[#16161D] text-[#71717A] border-[#27272A]'
          }`}
        >
          {selected.length} / {maxAllowed} seleccionados
        </span>
      </div>

      {/* Selected Instruments Active Tags */}
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-[#121217] border border-[#1F1F24]">
          {selected.map((id) => {
            const inst = INSTRUMENTOS_DISPONIBLES.find((i) => i.id === id);
            if (!inst) return null;
            return (
              <span
                key={id}
                id={`selected-tag-${id}`}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#6366F120] border border-[#6366F1] text-[#A78BFA] text-xs"
              >
                <Check className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>{inst.label.split('(')[0].trim()}</span>
                <button
                  type="button"
                  id={`remove-inst-${id}`}
                  onClick={() => removeInstrument(id)}
                  aria-label={`Eliminar ${inst.label}`}
                  className="p-0.5 rounded-full hover:bg-[#6366F130] text-[#A78BFA] transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            );
          })}
        </div>
      )}

      {/* Grid of instrument pills */}
      <div
        id="instrumentos-list-grid"
        className="flex flex-wrap gap-2 max-h-56 overflow-y-auto pr-1 select-none custom-scrollbar"
      >
        {INSTRUMENTOS_DISPONIBLES.map((inst) => {
          const isSelected = selected.includes(inst.id);
          const isDisabled = !isSelected && isMaxReached;

          return (
            <button
              key={inst.id}
              id={`instrument-btn-${inst.id}`}
              type="button"
              disabled={isDisabled}
              onClick={() => toggleInstrument(inst.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 border ${
                isSelected
                  ? 'bg-[#6366F120] border-[#6366F1] text-[#A78BFA]'
                  : isDisabled
                  ? 'bg-[#16161D]/50 border-[#27272A]/50 text-[#52525B] cursor-not-allowed'
                  : 'bg-[#16161D] border-[#27272A] text-[#71717A] hover:border-[#3F3F46] hover:text-[#D1D1D6]'
              }`}
            >
              {isSelected ? (
                <Check className="w-3 h-3 text-[#A78BFA]" />
              ) : (
                <Plus className="w-3 h-3 opacity-60" />
              )}
              <span>{inst.label.split('(')[0].trim()}</span>
            </button>
          );
        })}
      </div>

      {isMaxReached && (
        <p className="flex items-center gap-1.5 text-[11px] text-[#A78BFA] font-medium tracking-wide">
          <AlertCircle className="w-3.5 h-3.5" />
          Límite de 3 instrumentos alcanzado para síntesis óptima en Lyria.
        </p>
      )}
    </div>
  );
};
