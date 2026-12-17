// biome-ignore-all lint/style/useNamingConvention: Mantine variables
import { Anchor, type CSSVariablesResolver, createTheme } from '@mantine/core'

export const theme = createTheme({
  components: {
    Anchor: Anchor.extend({ styles: { root: { cursor: 'pointer' } } })
  },
  colors: {
    venetianRed: [
      '#FBF1EF',
      '#F3E0DC',
      '#E8C3BC',
      '#D99E94',
      '#CC8076',
      '#AE5B50',
      '#98493F',
      '#843F36',
      '#6B3029',
      '#50231F'
    ]
  },
  primaryColor: 'venetianRed',
  primaryShade: { light: 7, dark: 4 },
  fontFamily: 'Inter Variable, sans-serif',
  headings: {
    fontFamily: 'Instrument Serif, serif',
    fontWeight: '400',
    sizes: {
      h1: { fontSize: 'clamp(2.25rem, 6vw, 3rem)', lineHeight: '1.15' },
      h2: { fontSize: '2rem', lineHeight: '1.2' },
      h3: { fontSize: '1.75rem', lineHeight: '1.2' },
      h4: { fontSize: '1.5rem', lineHeight: '1.25' },
      h5: { fontSize: '1.25rem', lineHeight: '1.3' },
      h6: { fontSize: '1.125rem', lineHeight: '1.3' }
    }
  },
  spacing: {
    xs: '0.5rem',
    sm: '0.75rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2.5rem'
  },
  lineHeights: { md: '1.65' },
  defaultRadius: '2px',
  respectReducedMotion: true,
  other: {
    light: {
      surface: '#EDECE7',
      border: '#D6D3CA',
      gold: '#A48C60',
      selected: '#ECE6E0'
    },
    dark: {
      surface: '#24272A',
      border: '#42423E',
      gold: '#C0AA80',
      selected: '#292628'
    }
  }
})

export const cssVariablesResolver: CSSVariablesResolver = theme => ({
  variables: { '--mantine-line-height': '1.65' },
  light: {
    '--mantine-color-body': '#F7F6F2',
    '--mantine-color-text': '#242522',
    '--mantine-color-dimmed': '#605E57',
    '--mantine-color-anchor': '#843F36',
    '--mantine-color-error': '#843F36',
    '--mantine-color-default-border': theme.other.light.border,
    '--app-surface': theme.other.light.surface,
    '--app-gold': theme.other.light.gold,
    '--app-selected': theme.other.light.selected
  },
  dark: {
    '--mantine-color-body': '#181A1C',
    '--mantine-color-text': '#E9E6DE',
    '--mantine-color-dimmed': '#A19E95',
    '--mantine-color-anchor': '#CC8076',
    '--mantine-color-error': '#CC8076',
    '--mantine-color-default-border': theme.other.dark.border,
    '--app-surface': theme.other.dark.surface,
    '--app-gold': theme.other.dark.gold,
    '--app-selected': theme.other.dark.selected
  }
})
