// biome-ignore-all lint/style/useNamingConvention: Mantine variables
import {
  Anchor,
  type CSSVariablesResolver,
  createTheme,
  Text,
  Title
} from '@mantine/core'
import type { CSSProperties } from 'react'

const literary = '"EB Garamond Variable", serif'
const functional = '"Source Sans 3 Variable", sans-serif'
const heading: CSSProperties = {
  fontFamily: literary,
  fontSize: 'clamp(1.8rem, 5vw, 2.3rem)',
  fontWeight: 500,
  fontStyle: 'normal',
  lineHeight: 1.2,
  letterSpacing: '0em',
  textTransform: 'none'
}
const typography: Record<string, CSSProperties> = {
  'ceremonial-title': {
    ...heading,
    fontFamily: '"Cinzel Variable", serif',
    fontSize: 'clamp(2rem, 6vw, 3.5rem)',
    textTransform: 'uppercase',
    letterSpacing: '0.025em'
  },
  'chapter-heading': heading,
  'literary-page-heading': heading,
  'subordinate-section-heading': { ...heading, fontSize: '1.5rem' },
  'sage-guidance': {
    fontFamily: literary,
    fontSize: '1.5rem',
    fontWeight: 400,
    fontStyle: 'normal',
    lineHeight: 1.5,
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  'primary-menu-choice': {
    fontFamily: literary,
    fontSize: '1.5rem',
    fontWeight: 500,
    fontStyle: 'normal',
    lineHeight: 1.35,
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  'selected-menu-choice': {
    fontFamily: literary,
    fontSize: '1.5rem',
    fontWeight: 600,
    fontStyle: 'normal',
    lineHeight: 1.35,
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  'latin-greeting': {
    fontFamily: literary,
    fontSize: '1.375rem',
    fontWeight: 400,
    fontStyle: 'italic',
    lineHeight: 1.5,
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  prayer: {
    fontFamily: literary,
    fontSize: '1.375rem',
    fontWeight: 400,
    fontStyle: 'normal',
    lineHeight: 1.8,
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  'examination-question': {
    fontFamily: literary,
    fontSize: '1.25rem',
    fontWeight: 500,
    fontStyle: 'normal',
    lineHeight: 1.55,
    letterSpacing: '0em',
    textTransform: 'none'
  },
  navigation: {
    fontFamily: functional,
    fontSize: '1rem',
    fontWeight: 500,
    fontStyle: 'normal',
    lineHeight: 1.65,
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  'supporting-text': {
    fontFamily: functional,
    fontSize: '1rem',
    fontWeight: 400,
    fontStyle: 'normal',
    lineHeight: 1.65,
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  'context-label': {
    fontFamily: functional,
    fontSize: '0.875rem',
    fontWeight: 500,
    fontStyle: 'normal',
    lineHeight: 1.65,
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  'eyebrow-label': {
    fontFamily: functional,
    fontSize: '0.875rem',
    fontWeight: 500,
    fontStyle: 'normal',
    lineHeight: 1.65,
    letterSpacing: '0.17em',
    textTransform: 'uppercase'
  },
  'progress-indicator': {
    fontFamily: functional,
    fontSize: '0.875rem',
    fontWeight: 500,
    fontStyle: 'normal',
    lineHeight: 1.65,
    letterSpacing: 'normal',
    textTransform: 'none'
  },
  metadata: {
    fontFamily: functional,
    fontSize: '0.875rem',
    fontWeight: 400,
    fontStyle: 'normal',
    lineHeight: 1.65,
    letterSpacing: 'normal',
    textTransform: 'none'
  }
}

export const theme = createTheme({
  components: {
    Anchor: Anchor.extend({ styles: { root: { cursor: 'pointer' } } }),
    Title: Title.extend({
      styles: (theme, props) => ({
        root: theme.other.typography[props.variant ?? '']
      })
    }),
    Text: Text.extend({
      styles: (theme, props) => ({
        root: theme.other.typography[props.variant ?? '']
      })
    })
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
  primaryShade: { light: 7, dark: 5 },
  fontFamily: functional,
  headings: {
    fontFamily: literary,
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
    typography,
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
