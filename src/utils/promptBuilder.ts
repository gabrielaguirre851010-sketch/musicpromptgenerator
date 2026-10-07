import { LyriaFormData } from '../types';
import {
  GENEROS_Y_EPOCAS,
  RITMOS,
  INSTRUMENTOS_DISPONIBLES,
  DISENOS_VOCALES,
  IDIOMAS,
} from '../data/musicOptions';

export interface GeneratedPromptPackage {
  primaryPrompt: string; // The primary prompt recommended for Google Lyria
  spanishPrompt: string; // Full descriptive version in Spanish
  structuredTokens: string; // Bracketed token format [Genre: ...]
  shortPrompt: string; // Compact prompt for quick queries
  suggestedBpm: string;
  acousticVibe: string[];
  tips: string[];
}

export function buildLyriaPrompts(data: LyriaFormData): GeneratedPromptPackage {
  // 1. Resolve Genero & Epoca
  let generoOption = null;
  let generoGroupName = 'Música';
  for (const group of GENEROS_Y_EPOCAS) {
    const found = group.options.find((o) => o.value === data.generoEpoca);
    if (found) {
      generoOption = found;
      generoGroupName = group.groupName;
      break;
    }
  }

  const genreLabelEs = generoOption?.label || 'Música contemporánea';
  const genreLabelEn = generoOption?.englishLabel || 'Contemporary music';
  const suggestedBpm = generoOption?.bpmSuggestion || '110-120 BPM';

  // 2. Resolve Ritmo
  const ritmoObj = RITMOS.find((r) => r.value === data.ritmo) || RITMOS[2];
  const ritmoLabelEs = ritmoObj.label;
  const ritmoLabelEn = ritmoObj.englishLabel;

  // 3. Resolve Instrumentos (max 3)
  const selectedInstruments = data.instrumentos
    .map((id) => INSTRUMENTOS_DISPONIBLES.find((inst) => inst.id === id))
    .filter(Boolean);

  const instListEs =
    selectedInstruments.length > 0
      ? selectedInstruments.map((i) => i!.label.split('(')[0].trim()).join(', ')
      : 'Arreglo acústico y sintetizadores equilibrados';

  const instListEn =
    selectedInstruments.length > 0
      ? selectedInstruments.map((i) => i!.english).join(', ')
      : 'balanced acoustic instruments and modern synths';

  // 4. Resolve Purpose & Vocals
  const isInstrumentalJingle = data.proposito === 'Jingle instrumental';
  const isJingle = data.proposito === 'Jingle cantado' || data.proposito === 'Jingle instrumental';

  const vocalObj = !isInstrumentalJingle
    ? DISENOS_VOCALES.find((v) => v.value === data.disenoVocal) || DISENOS_VOCALES[0]
    : null;

  const vocalTextEs = isInstrumentalJingle
    ? 'Composición 100% instrumental sin voces'
    : vocalObj?.desc || 'Voz melódica';

  const vocalTextEn = isInstrumentalJingle
    ? 'pure instrumental composition without any vocals'
    : vocalObj?.english || 'expressive lead vocals';

  const idiomaObj = !isInstrumentalJingle
    ? IDIOMAS.find((i) => i.value === data.idiomaLetra) || IDIOMAS[0]
    : null;

  const idiomaTextEn = !isInstrumentalJingle && idiomaObj
    ? `sung in ${idiomaObj.value === 'Español' ? 'Spanish' : 'English'}`
    : '';

  // 5. Narrative / Theme / Lyrics
  const themeTrimmed = data.temaLetra.trim();

  // --- Build Primary Prompt (Optimized for Google Lyria / MusicLM models) ---
  const purposePrefixEn =
    data.proposito === 'Obra artística'
      ? 'A polished studio-grade artistic composition'
      : data.proposito === 'Jingle cantado'
      ? 'A memorable, radio-ready broadcast commercial jingle with catchy vocal hooks'
      : 'A slick, high-energy instrumental commercial jingle and sonic brand ident';

  const vocalPhraseEn = !isInstrumentalJingle
    ? `Featuring ${vocalTextEn}${idiomaTextEn ? `, ${idiomaTextEn}` : ''}.`
    : 'Strictly instrumental arrangement, no vocals.';

  const themePhraseEn = themeTrimmed
    ? isJingle
      ? `Brand message & hook concept: "${themeTrimmed}".`
      : `Lyrical theme & story: "${themeTrimmed}".`
    : '';

  const primaryPrompt = [
    `${purposePrefixEn} in the style of ${genreLabelEn}.`,
    `Rhythmic feel is ${ritmoLabelEn} (suggested tempo ${suggestedBpm}).`,
    `Core instrumentation centered around ${instListEn}.`,
    vocalPhraseEn,
    themePhraseEn,
    'Acoustic qualities: pristine modern production, crystal-clear stereo imaging, polished frequency balance, dynamic range master.',
  ]
    .filter(Boolean)
    .join(' ');

  // --- Build Spanish Prompt ---
  const purposePrefixEs =
    data.proposito === 'Obra artística'
      ? 'Composición artística de estudio'
      : data.proposito === 'Jingle cantado'
      ? 'Jingle comercial publicitario y pegadizo'
      : 'Jingle comercial instrumental para identidad de marca';

  const vocalPhraseEs = !isInstrumentalJingle
    ? `Diseño vocal: ${vocalTextEs}${idiomaObj ? ` (interpretado en ${idiomaObj.label})` : ''}.`
    : 'Arreglo puramente instrumental, sin voces.';

  const themePhraseEs = themeTrimmed
    ? `Tema / Letra: "${themeTrimmed}".`
    : '';

  const spanishPrompt = [
    `${purposePrefixEs} en el estilo de ${genreLabelEs} (${generoGroupName}).`,
    `Cadencia y ritmo: ${ritmoLabelEs} (${ritmoObj.desc}, tempo sugerido ${suggestedBpm}).`,
    `Instrumentos destacados: ${instListEs}.`,
    vocalPhraseEs,
    themePhraseEs,
    'Calidad de producción: masterizado con definición estéreo, calidez analógica y mezcla profesional para Google Lyria.',
  ]
    .filter(Boolean)
    .join(' ');

  // --- Build Structured Token Prompt ---
  const tokenParts = [
    `[Purpose: ${data.proposito}]`,
    `[Genre & Era: ${genreLabelEs}]`,
    `[Rhythm/Cadence: ${ritmoLabelEs} ~ ${suggestedBpm}]`,
    `[Key Instruments: ${selectedInstruments.length > 0 ? selectedInstruments.map((i) => i!.label.split('(')[0].trim()).join(', ') : 'None specified'}]`,
  ];

  if (!isInstrumentalJingle) {
    tokenParts.push(`[Vocal Design: ${data.disenoVocal}]`);
    tokenParts.push(`[Language: ${data.idiomaLetra}]`);
  } else {
    tokenParts.push(`[Vocal Design: Instrumental Only]`);
  }

  if (themeTrimmed) {
    tokenParts.push(`[Theme/Lyrics: "${themeTrimmed}"]`);
  }

  tokenParts.push(`[Audio Fidelity: Studio Master, Balanced EQ, Stereo Depth]`);
  const structuredTokens = tokenParts.join(' ');

  // --- Short / Compact Prompt ---
  const shortPrompt = [
    genreLabelEn,
    data.ritmo,
    instListEn,
    !isInstrumentalJingle ? `${data.disenoVocal} vocals in ${data.idiomaLetra}` : 'Instrumental',
    themeTrimmed ? `"${themeTrimmed.slice(0, 60)}..."` : '',
    suggestedBpm,
  ]
    .filter(Boolean)
    .join(', ');

  // Acoustic vibes tags
  const acousticVibe: string[] = [
    genreLabelEs,
    ritmoLabelEs,
    suggestedBpm,
    isInstrumentalJingle ? 'Solo Instrumental' : `Voz: ${data.disenoVocal}`,
    ...selectedInstruments.map((i) => i!.label.split('(')[0].trim()),
  ];

  // Tips for user
  const tips: string[] = [
    'Google Lyria sintetiza mejor los arreglos cuando se limitan a 2 o 3 instrumentos clave bien definidos.',
    isInstrumentalJingle
      ? 'Al ser Jingle Instrumental, la mezcla destacará ganchos melódicos con los instrumentos elegidos.'
      : `El diseño vocal "${data.disenoVocal}" guiará la articulación melódica y formantes del modelo.`,
    themeTrimmed
      ? 'La letra o tema especificado será usado por el motor para modular el estado emocional y la prosodia.'
      : 'Puedes ingresar frases cortas o slogans en "Tema o Letra" para guiar la melodía cantada.',
  ];

  return {
    primaryPrompt,
    spanishPrompt,
    structuredTokens,
    shortPrompt,
    suggestedBpm,
    acousticVibe,
    tips,
  };
}
