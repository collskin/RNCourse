export const colors = {
  bone: '#EFEAE0',
  bone2: '#E6DFD0',
  bone3: '#D9D1BF',

  ink: '#0E0E0C',
  ink2: '#1A1A16',
  ink3: '#2A2A24',

  signal: '#FF5B1F',
  signalText: '#AE3D0C',                  
  signalLow: 'rgba(255, 91, 31, 0.12)',
  signalSoft: '#F4D5C2',

  paper: '#E8E4D8',
  clay: '#ECE0CE',
  stone: '#DDD7C9',

  hairline: 'rgba(14, 14, 12, 0.22)',
  hairlineStrong: 'rgba(14, 14, 12, 0.45)',
  mute: 'rgba(14, 14, 12, 0.72)',
  mute2: 'rgba(14, 14, 12, 0.62)',

  onInk: '#EFEAE0',
  onInkMute: 'rgba(239, 234, 224, 0.55)',
};

export const fonts = {
  serif: 'Fraunces_700Bold',
  serifRegular: 'Fraunces_400Regular',
  mono: 'JetBrainsMono_400Regular',
  monoMedium: 'JetBrainsMono_500Medium',
};

export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 40 };
export const radius = { sm: 3, md: 7, lg: 12 };

export const layout = {
  gutter: (screenWidth: number) =>
    Math.round(Math.min(40, Math.max(16, screenWidth * 0.03))),
  tablePad: 8,
  maxContent: 560,
};

export const pairColors = [
  '#FF5B1F', // signal
  '#0E0E0C', // ink
  '#AE3D0C', // rust
  '#2F4739', // pine
  '#3D4C6B', // slate
  '#8C2F39', // brick
  '#7A5C2E', // bronze
  '#2A5F5A', // teal
  '#6B4C7A', // plum
  '#A8761C', // ochre
  '#4A5A2A', // olive
  '#5C3A21', // umber
];