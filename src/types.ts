export type Proposito = 'Obra artística' | 'Jingle cantado' | 'Jingle instrumental';

export type Ritmo = 'Atmosférico' | 'Balada' | 'Groove' | 'Bailable' | 'Frenético';

export type DisenoVocal = 'Female' | 'Male' | 'Duet' | 'Chopped/Effects' | 'Instrumental';

export type IdiomaLetra = 'Español' | 'Inglés';

export interface LyriaFormData {
  proposito: Proposito;
  generoEpoca: string;
  ritmo: Ritmo;
  instrumentos: string[];
  disenoVocal: DisenoVocal;
  idiomaLetra: IdiomaLetra;
  temaLetra: string;
}

export interface GeneroOption {
  value: string;
  label: string;
  englishLabel: string;
  bpmSuggestion: string;
}

export interface GeneroGroup {
  groupName: string;
  options: GeneroOption[];
}

export interface PromptPreset {
  id: string;
  name: string;
  description: string;
  data: Partial<LyriaFormData>;
}
