import { GeneroGroup, Proposito, Ritmo, DisenoVocal, IdiomaLetra, PromptPreset } from '../types';

export const PROPOSITOS: { value: Proposito; label: string; desc: string }[] = [
  {
    value: 'Obra artística',
    label: 'Obra artística',
    desc: 'Composición musical completa con estructura artística detallada',
  },
  {
    value: 'Jingle cantado',
    label: 'Jingle cantado',
    desc: 'Cápsula publicitaria pegadiza con voz, coro o gancho melódico',
  },
  {
    value: 'Jingle instrumental',
    label: 'Jingle instrumental',
    desc: 'Pieza de fondo comercial sin voces, enfocada en dinámica de marca',
  },
];

export const GENEROS_Y_EPOCAS: GeneroGroup[] = [
  {
    groupName: 'Pop',
    options: [
      {
        value: 'synthpop-80s',
        label: 'Synthpop (Años 80)',
        englishLabel: '1980s synth-pop with nostalgic neon arpeggios',
        bpmSuggestion: '115-125 BPM',
      },
      {
        value: 'pop-contemporaneo-2020s',
        label: 'Pop Contemporáneo / Radio Hit (2020s)',
        englishLabel: 'Contemporary 2020s commercial radio pop',
        bpmSuggestion: '110-128 BPM',
      },
      {
        value: 'indie-pop-2010s',
        label: 'Indie Pop / Bedroom Pop (2010s)',
        englishLabel: 'Intimate indie bedroom pop with warm lo-fi tape textures',
        bpmSuggestion: '90-105 BPM',
      },
      {
        value: 'disco-pop-70s',
        label: 'Disco Pop Funk (Años 70)',
        englishLabel: 'Late 1970s disco pop with infectious funk groove',
        bpmSuggestion: '118-124 BPM',
      },
      {
        value: 'dream-pop',
        label: 'Dream Pop / Shoegaze etéreo',
        englishLabel: 'Ethereal dream pop with lush reverb-drenched guitars',
        bpmSuggestion: '85-110 BPM',
      },
    ],
  },
  {
    groupName: 'Rock',
    options: [
      {
        value: 'classic-rock-70s',
        label: 'Classic Rock / Arena Rock (Años 70)',
        englishLabel: '1970s classic rock with punchy riffs and organic rhythm section',
        bpmSuggestion: '110-130 BPM',
      },
      {
        value: 'grunge-alt-rock-90s',
        label: 'Grunge / Rock Alternativo (Años 90)',
        englishLabel: '1990s grunge alternative rock with gritty fuzz distortion',
        bpmSuggestion: '95-120 BPM',
      },
      {
        value: 'indie-rock-2000s',
        label: 'Indie Rock / Post-Punk Revival (2000s)',
        englishLabel: '2000s indie rock revival with energetic angular rhythms',
        bpmSuggestion: '130-150 BPM',
      },
      {
        value: 'psychedelic-rock-60s',
        label: 'Rock Psicodélico (Años 60)',
        englishLabel: '1960s psychedelic rock with swirling phase and vintage organ',
        bpmSuggestion: '90-115 BPM',
      },
      {
        value: 'hard-rock-moderno',
        label: 'Hard Rock Moderno',
        englishLabel: 'Modern heavy hard rock with massive down-tuned riffs',
        bpmSuggestion: '120-140 BPM',
      },
    ],
  },
  {
    groupName: 'Urbano y Latino',
    options: [
      {
        value: 'reggaeton-contemporaneo',
        label: 'Reggaetón Contemporáneo (2020s)',
        englishLabel: 'Modern chart-topping reggaeton with crisp dembow bounce',
        bpmSuggestion: '90-95 BPM',
      },
      {
        value: 'reggaeton-clasico-2000s',
        label: 'Reggaetón Clásico / Perreo (Años 2000s)',
        englishLabel: 'Old-school early 2000s reggaeton with classic synthetic dembow',
        bpmSuggestion: '94-98 BPM',
      },
      {
        value: 'trap-latino',
        label: 'Trap Latino / 808 Oscuro',
        englishLabel: 'Dark Latin trap with subterranean 808 slides and sharp hi-hats',
        bpmSuggestion: '130-145 BPM',
      },
      {
        value: 'afrobeats-fusion',
        label: 'Afrobeats / Fusión Urbana',
        englishLabel: 'Sunny Afrobeats crossover with rhythmic syncopation',
        bpmSuggestion: '100-110 BPM',
      },
      {
        value: 'salsa-brava-70s',
        label: 'Salsa Brava Clásica (Años 70)',
        englishLabel: '1970s authentic salsa brava with brass section and montuno piano',
        bpmSuggestion: '180-210 BPM (tempo rápido)',
      },
      {
        value: 'cumbia-electronica',
        label: 'Cumbia Electrónica / Neocumbia',
        englishLabel: 'Electro-cumbia blending indigenous güiro percussion with modern subs',
        bpmSuggestion: '85-98 BPM',
      },
    ],
  },
  {
    groupName: 'Electrónica',
    options: [
      {
        value: 'deep-house-club',
        label: 'Deep House / Melodic House',
        englishLabel: 'Warm melodic deep house with four-on-the-floor kick and lush chords',
        bpmSuggestion: '122-126 BPM',
      },
      {
        value: 'synthwave-retrowave',
        label: 'Synthwave / Retrowave (Estilo 80s)',
        englishLabel: 'Cinematic synthwave outrun with pulsing bassline and gated snares',
        bpmSuggestion: '105-120 BPM',
      },
      {
        value: 'lofi-chillhop',
        label: 'Lo-Fi Chillhop / Study Beats',
        englishLabel: 'Dusty vinyl lo-fi hip-hop chill beats with mellow rhodes',
        bpmSuggestion: '75-88 BPM',
      },
      {
        value: 'techno-berlin',
        label: 'Techno Melódico / Minimal',
        englishLabel: 'Hypnotic driving melodic techno with relentless industrial pulse',
        bpmSuggestion: '128-134 BPM',
      },
      {
        value: 'drum-and-bass-90s',
        label: 'Drum & Bass / Liquid D&B',
        englishLabel: 'High-speed liquid drum and bass with rolling breaks and warm subs',
        bpmSuggestion: '170-175 BPM',
      },
      {
        value: 'ambient-downtempo',
        label: 'Ambient / Downtempo Meditativo',
        englishLabel: 'Spacious ambient soundscape with organic textures and evolving drones',
        bpmSuggestion: '60-80 BPM',
      },
    ],
  },
  {
    groupName: 'Jazz, Soul y R&B',
    options: [
      {
        value: 'neo-soul-2000s',
        label: 'Neo-Soul / Groove Orgánico (2000s)',
        englishLabel: 'Laid-back neo-soul with lush extended chords and off-grid pocket drums',
        bpmSuggestion: '80-92 BPM',
      },
      {
        value: 'motown-soul-60s',
        label: 'Classic Motown / Soul (Años 60)',
        englishLabel: '1960s Motown soul with driving tambourine, horn stabs, and melodic bass',
        bpmSuggestion: '115-130 BPM',
      },
      {
        value: 'rb-contemporaneo',
        label: 'R&B Contemporáneo / Smooth Trap-Soul',
        englishLabel: 'Modern silky R&B with atmospheric synth washes and deep low-end',
        bpmSuggestion: '85-110 BPM',
      },
      {
        value: 'jazz-noir-50s',
        label: 'Jazz Noir / Cool Jazz (Años 50)',
        englishLabel: 'Moody 1950s cool jazz with brushed snare, muted trumpet, and upright bass',
        bpmSuggestion: '70-95 BPM',
      },
    ],
  },
  {
    groupName: 'Acústico, Folk y Cinemático',
    options: [
      {
        value: 'indie-folk-acustico',
        label: 'Indie Folk / Acústico Íntimo',
        englishLabel: 'Intimate acoustic indie folk with fingerpicked guitars and stomps',
        bpmSuggestion: '85-115 BPM',
      },
      {
        value: 'bossa-nova-60s',
        label: 'Bossa Nova Clásica (Años 60)',
        englishLabel: 'Gentle 1960s Rio bossa nova with nylon acoustic guitar and subtle percussion',
        bpmSuggestion: '120-135 BPM',
      },
      {
        value: 'cinematic-orquestal',
        label: 'Cinemático / Banda Sonora Orquestal',
        englishLabel: 'Epic cinematic orchestral composition with hybrid electronic impact',
        bpmSuggestion: 'Variable',
      },
    ],
  },
];

export const RITMOS: {
  value: Ritmo;
  label: string;
  desc: string;
  englishLabel: string;
  cadence: string;
}[] = [
  {
    value: 'Atmosférico',
    label: 'Atmosférico',
    desc: 'Textura envolvente, etérea, sin pulso rígido o con ritmo flotante',
    englishLabel: 'Atmospheric and ambient with floating, expansive spatial dynamics',
    cadence: 'Tiempo libre / 60-75 BPM',
  },
  {
    value: 'Balada',
    label: 'Balada',
    desc: 'Cadencia pausada, emotiva y reflexiva',
    englishLabel: 'Slow-tempo ballad feel, intimate, emotional, and reflective',
    cadence: 'Pausado / 70-85 BPM',
  },
  {
    value: 'Groove',
    label: 'Groove',
    desc: 'Ritmo contagioso en el bolsillo (pocket), cadencia balanceada',
    englishLabel: 'Locked-in soulful groove, head-nodding pocket and rhythmic swing',
    cadence: 'Medio / 90-112 BPM',
  },
  {
    value: 'Bailable',
    label: 'Bailable',
    desc: 'Pulso constante diseñado para la pista de baile o movimiento',
    englishLabel: 'Uptempo danceable pulse, infectious energy built for movement and club play',
    cadence: 'Animado / 115-128 BPM',
  },
  {
    value: 'Frenético',
    label: 'Frenético',
    desc: 'Alta velocidad, percusión implacable y máxima adrenalina',
    englishLabel: 'High-octane frenetic tempo, relentless percussion, and explosive drive',
    cadence: 'Rápido / 135-175 BPM',
  },
];

export const INSTRUMENTOS_DISPONIBLES: {
  id: string;
  label: string;
  category: 'Cuerdas' | 'Teclados' | 'Sintetizadores y Beats' | 'Vientos y Percusión';
  english: string;
}[] = [
  { id: 'acoustic-guitar', label: 'Acoustic Guitar (Guitarra Acústica)', category: 'Cuerdas', english: 'acoustic guitar' },
  { id: 'electric-guitar', label: 'Electric Guitar (Guitarra Eléctrica)', category: 'Cuerdas', english: 'electric guitar' },
  { id: 'analog-synths', label: 'Analog Synths (Sintetizadores Análogos)', category: 'Sintetizadores y Beats', english: 'vintage analog synthesizers' },
  { id: '808s', label: '808s (Sub-bass & Roland TR-808)', category: 'Sintetizadores y Beats', english: 'deep tuned 808 sub-bass' },
  { id: 'grand-piano', label: 'Grand Piano (Piano de Cola)', category: 'Teclados', english: 'grand acoustic piano' },
  { id: 'rhodes-piano', label: 'Rhodes / Electric Piano', category: 'Teclados', english: 'warm Fender Rhodes electric piano' },
  { id: 'electric-bass', label: 'Bass (Bajo Eléctrico / Slap Bass)', category: 'Cuerdas', english: 'funky electric bass guitar' },
  { id: 'live-drums', label: 'Live Drums (Batería Acústica en vivo)', category: 'Sintetizadores y Beats', english: 'organic live drum kit' },
  { id: 'drum-machine', label: 'Drum Machine (TR-909 / Trap Kit)', category: 'Sintetizadores y Beats', english: 'crisp modern drum machine' },
  { id: 'saxophone-brass', label: 'Saxophone & Brass Section', category: 'Vientos y Percusión', english: 'expressive saxophone and brass horns' },
  { id: 'strings-orchestra', label: 'Strings (Sección de Cuerdas / Violines)', category: 'Cuerdas', english: 'lush orchestral string section' },
  { id: 'ambient-pads', label: 'Ambient Synth Pads & Reverbs', category: 'Teclados', english: 'spacious ambient pads and textures' },
  { id: 'latin-percussion', label: 'Percusión Latina (Congas, Güiro, Clave)', category: 'Vientos y Percusión', english: 'authentic Latin percussion' },
  { id: 'vocoder-talkbox', label: 'Vocoder & Talkbox Synth', category: 'Sintetizadores y Beats', english: 'robotic vocoder and talkbox accents' },
];

export const DISENOS_VOCALES: {
  value: DisenoVocal;
  label: string;
  desc: string;
  english: string;
}[] = [
  {
    value: 'Female',
    label: 'Female (Voz Femenina)',
    desc: 'Línea melódica solista con timbre femenino expresivo',
    english: 'expressive female lead vocals',
  },
  {
    value: 'Male',
    label: 'Male (Voz Masculina)',
    desc: 'Línea vocal solista con timbre masculino característico',
    english: 'soulful male lead vocals',
  },
  {
    value: 'Duet',
    label: 'Duet (Dúo / Voces Combinadas)',
    desc: 'Contrapunto armónico con voces masculina y femenina entrelazadas',
    english: 'dynamic duet with male and female harmony interplay',
  },
  {
    value: 'Chopped/Effects',
    label: 'Chopped/Effects (Vocal Chops y Efectos)',
    desc: 'Muestras vocales procesadas rítmicamente, auto-tune o texturas glitch',
    english: 'rhythmic vocal chops, pitched formant effects, and modern vocoder textures',
  },
  {
    value: 'Instrumental',
    label: 'Instrumental (Sin Voz)',
    desc: 'Composición puramente instrumental guiada por solistas de instrumentos',
    english: 'fully instrumental arrangement with no vocal lines',
  },
];

export const IDIOMAS: {
  value: IdiomaLetra;
  label: string;
  english: string;
}[] = [
  { value: 'Español', label: 'Español', english: 'lyrics in Spanish' },
  { value: 'Inglés', label: 'Inglés', english: 'lyrics in English' },
];

export const PRESETS: PromptPreset[] = [
  {
    id: 'preset-jingle-cafe',
    name: 'Jingle Café Matutino',
    description: 'Jingle cantado pegadizo de 15-30s estilo pop acústico alegre',
    data: {
      proposito: 'Jingle cantado',
      generoEpoca: 'indie-pop-2010s',
      ritmo: 'Groove',
      instrumentos: ['acoustic-guitar', 'grand-piano', 'live-drums'],
      disenoVocal: 'Female',
      idiomaLetra: 'Español',
      temaLetra: 'Despierta tu día con el aroma de Café Aroma Real. Fresco, tostado y listo para darte la mejor sonrisa cada mañana.',
    },
  },
  {
    id: 'preset-synthwave-80s',
    name: 'Odisea Synthwave 80s',
    description: 'Obra artística con sintetizadores analógicos y ritmo bailable',
    data: {
      proposito: 'Obra artística',
      generoEpoca: 'synthwave-retrowave',
      ritmo: 'Bailable',
      instrumentos: ['analog-synths', '808s', 'drum-machine'],
      disenoVocal: 'Chopped/Effects',
      idiomaLetra: 'Inglés',
      temaLetra: 'Conduciendo a medianoche por una autopista iluminada por luces de neón púrpura y magenta, persiguiendo recuerdos.',
    },
  },
  {
    id: 'preset-reggaeton-hit',
    name: 'Banger Urbano Latino',
    description: 'Composición bailable con bajo 808 y dueto vocal',
    data: {
      proposito: 'Obra artística',
      generoEpoca: 'reggaeton-contemporaneo',
      ritmo: 'Bailable',
      instrumentos: ['808s', 'analog-synths', 'drum-machine'],
      disenoVocal: 'Duet',
      idiomaLetra: 'Español',
      temaLetra: 'Encuentro en la pista de baile, miradas cómplices bajo las luces de la ciudad y el deseo de no parar hasta que amanezca.',
    },
  },
  {
    id: 'preset-jingle-tech',
    name: 'Jingle Tech Instrumental',
    description: 'Cortinilla comercial moderna sin voces para startups o apps',
    data: {
      proposito: 'Jingle instrumental',
      generoEpoca: 'deep-house-club',
      ritmo: 'Groove',
      instrumentos: ['analog-synths', 'ambient-pads', 'drum-machine'],
      disenoVocal: 'Instrumental',
      idiomaLetra: 'Español',
      temaLetra: 'Identidad sonora para aplicación financiera tecnológica: agilidad, confianza, innovación y claridad visual.',
    },
  },
];
