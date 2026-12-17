// Trode Port — TypeScript / React Native / Expo tokens
// Note: on React Native, avoid combining custom fontFamily with fontWeight.

export const trodePort = {
  bg: '#0b0e0d',
  bgWell: '#0d1210',
  bgRail: '#111614',
  bgRaised: '#161d1a',
  bgHover: '#1c2420',
  border: '#293530',
  borderStrong: '#465951',
  ink: '#dde4e0',
  inkUi: '#cdd6d1',
  inkSoft: '#8c9e95',
  inkFaint: '#596961',
  inkComment: '#677a71',
  accent: '#ff241a',
  accentStrong: '#ff473e',
  accentInk: '#0a0606',
  accentTint: '#2b1312',
  title: '#ff3a30',
  link: '#ff5b52',
  linkStrong: '#ff8680',
  ok: '#6ea88b',
  okBg: '#16261f',
  warn: '#db9a44',
  warnBg: '#2a2013',
  danger: '#ff382e',
  dangerBg: '#2e1413',
  dangerInk: '#ffd1ce',
  teal: '#7cb5a8',
  scrim: 'rgba(4, 6, 5, 0.72)',
} as const;

export const trodePortFonts = {
  display: 'Michroma-Regular',
  uiRegular: 'ChakraPetch-Regular',
  uiMedium: 'ChakraPetch-Medium',
  uiSemiBold: 'ChakraPetch-SemiBold',
} as const;

export const trodePortRadii = {
  sm: 2,
  md: 4,
  lg: 6,
} as const;

export const trodePortAnsi = {
  black: '#121815',
  red: '#ff382e',
  green: '#6ea88b',
  yellow: '#db9a44',
  blue: '#7fa89a',
  magenta: '#b58d7e',
  cyan: '#7cb5a8',
  white: '#cdd6d1',
  brightBlack: '#596961',
  brightRed: '#ff5c54',
  brightGreen: '#8cc4a8',
  brightYellow: '#ebb266',
  brightBlue: '#9cc2b5',
  brightMagenta: '#cca698',
  brightCyan: '#9acec2',
  brightWhite: '#ecf2ee',
} as const;

export type TrodePortPalette = typeof trodePort;
