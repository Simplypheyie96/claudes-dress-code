import type { ThemeStyle } from 'claude-code'

// All of these live in one font family, "Dress Code". The app can only be told one font name, so the text's size picks
// the one that is drawn: 15.1 points is the first, 15.2 the second. Keep this order the same as tools/build-fonts.py.
export const FONTS = [
  { id: 'mona-sans-expanded', name: 'Mona Sans Expanded' },
  { id: 'inter', name: 'Inter' },
  { id: 'geist', name: 'Geist' },
  { id: 'figtree', name: 'Figtree' },
  { id: 'hanken-grotesk', name: 'Hanken Grotesk' },
  { id: 'instrument-sans', name: 'Instrument Sans' },
  { id: 'lexend', name: 'Lexend' },
  { id: 'atkinson-hyperlegible-next', name: 'Atkinson Hyperlegible Next' },
  { id: 'jetbrains-mono', name: 'JetBrains Mono' },
  // Always last: it is also the code font, drawn at 16 points and every other size that picks nothing else.
  { id: 'geist-mono', name: 'Geist Mono' },
] as const

export const APP_FONT = { id: 'app', name: "The app's own" } as const

// A font of the person's own, if tools/build-fonts.py put one into the family on this computer. Its name is in OWN_FILE.
export const OWN = 'own'
export const OWN_FILE = 'DressCode-own.txt'

export const FILES = ['DressCode-Regular.ttf', 'DressCode-SemiBold.ttf', 'DressCode-Bold.ttf'] as const

const sizeOf = (id: string, base: number) => Math.round((base + (FONTS.findIndex(font => font.id === id) + 1) / 10) * 10) / 10

/** `code` is whatever is typed in Settings > Appearance > Code font. */
export const typeStyle = (id: string): ThemeStyle =>
  id === APP_FONT.id
    ? {}
    : id === OWN
      ? {
          Text: { fontFamily: ['code'], fontSize: 14.9, fontWeight: 'medium', lineHeight: 24, letterSpacing: 0.1 },
          Heading: { fontFamily: ['code'], fontSize: 17.9, fontWeight: 'semibold', lineHeight: 27, letterSpacing: 0.1 },
        }
      : {
        Text: { fontFamily: ['code'], fontSize: sizeOf(id, 15), lineHeight: 24, letterSpacing: 0.1 },
        Heading: { fontFamily: ['code'], fontSize: sizeOf(id, 18), lineHeight: 27, fontWeight: 'bold', letterSpacing: 0.1 },
      }

/** The font's name in its own letters. */
export const sample = (id: string, name: string) => {
  const face = id === APP_FONT.id ? 'font-family:system-ui;font-size:15px' : id === OWN ? `font-family:'${name.replace(/^✓ /, '')}';font-weight:500;letter-spacing:.1px;font-size:14.9px` : `font-family:'Dress Code',system-ui;font-size:${sizeOf(id, 15)}px`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="205" height="24"><style>text{${face};fill:#1c1c1a}@media (prefers-color-scheme:dark){text{fill:#f3f2ee}}</style><text y="17">${name.replace("'", '’')}</text></svg>`
}
