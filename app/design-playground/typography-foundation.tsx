import type { CSSProperties } from 'react'
import { QuestionList } from './question-list'
import { readingSections } from './reading-content'

export const literary = '"EB Garamond Variable"'

export const functional = '"Source Sans 3 Variable"'

export const reading: CSSProperties = {
  fontFamily: literary,
  fontSize: '1.25rem',
  fontWeight: 500,
  fontStyle: 'normal',
  lineHeight: 1.55,
  letterSpacing: '0em',
  textAlign: 'left',
  color: 'var(--mantine-color-text)',
  fontSynthesis: 'none'
}

export const panel: CSSProperties = {
  border: '1px solid var(--mantine-color-default-border)',
  padding: '1rem',
  margin: '1rem auto 2.5rem',
  maxWidth: '44rem',
  color: 'var(--mantine-color-text)'
}

export const heading: CSSProperties = {
  fontFamily: literary,
  fontSize: 'clamp(1.8rem, 5vw, 2.3rem)',
  fontWeight: 500,
  fontStyle: 'normal',
  lineHeight: 1.2,
  letterSpacing: '0em',
  textAlign: 'left',
  overflowWrap: 'anywhere'
}

export const guidance = 'Consider the place God holds in your life.'

export const prayer =
  'Our Father, who art in heaven, hallowed be thy name. Thy kingdom come, thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us. And lead us not into temptation, but deliver us from evil. Amen.'

export const voice = (size: string): CSSProperties => ({
  fontFamily: literary,
  fontSize: size,
  fontWeight: 400,
  fontStyle: 'normal',
  lineHeight: 1.5,
  color: 'var(--mantine-color-text)'
})

export function ReadingQuestions({
  items = readingSections[0].questions
}: {
  items?: string[]
}) {
  return (
    <div style={reading}>
      <QuestionList items={items} inherit label="Examination questions" />
    </div>
  )
}
