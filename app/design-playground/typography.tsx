import {
  Button,
  NativeSelect,
  NumberInput,
  SimpleGrid,
  Text,
  Title
} from '@mantine/core'
import { useState } from 'react'
import { JourneyExperiments } from './journey-experiments'
import { QuestionList } from './question-list'
import { readingSections } from './reading-content'
import {
  functional,
  guidance,
  heading,
  literary,
  panel,
  prayer,
  ReadingQuestions,
  voice
} from './typography-foundation'

export function ApprovedTypography() {
  return (
    <section>
      <Title order={3}>Approved typography foundation</Title>
      <Text>
        Approved direction for the playground; the production theme has not yet
        been changed.
      </Text>
      <p style={{ fontFamily: '"Cinzel Variable"' }}>
        Cinzel — ceremonial display typography
      </p>
      <p style={{ fontFamily: literary }}>EB Garamond — literary typography</p>
      <p style={{ fontFamily: functional }}>
        Source Sans 3 — functional typography
      </p>
      <Text>
        EB Garamond: section heading clamp(1.8rem, 5vw, 2.3rem) / 500 upright;
        sage 1.5rem / 400 upright; prayer 1.375rem / 400 upright; questions
        1.25rem / 500 upright; Latin greeting 1.375rem / 400 italic.
      </Text>
      <Text>
        Examination reading: 1.55 line height · 0em spacing · maximum width
        44rem · left aligned · constant rem size · primary text color.
      </Text>
      <div style={{ ...panel, boxSizing: 'border-box' }}>
        <ReadingQuestions />
      </div>
    </section>
  )
}

export function TypographyPattern() {
  return (
    <section>
      <Title order={3}>Traditional Book Chapter</Title>
      <Text>Approved literary composition and sizes.</Text>
      {[
        'Solidarity',
        'You shall humbly receive your Creator in Holy Communion at least during the Easter season.'
      ].map((title, index) => (
        <div key={title} style={panel}>
          <p style={{ fontFamily: functional }}>
            {index === 0 ? 'Catholic Social Teaching' : 'Church precepts'}
          </p>
          <h4 style={heading}>{title}</h4>
          <p style={voice('1.5rem')}>{guidance}</p>
          <p style={{ ...voice('1.375rem'), lineHeight: 1.8 }}>{prayer}</p>
          <ReadingQuestions
            items={
              index === 0
                ? readingSections[0].questions
                : [
                    'Have I failed to receive Holy Communion at least once during the Easter season?'
                  ]
            }
          />
        </div>
      ))}
    </section>
  )
}

export function TypographyExperiments() {
  return (
    <>
      <JourneyExperiments />
      <ReadingAdjustment />
    </>
  )
}

function ReadingAdjustment() {
  const [family, setFamily] = useState('EB Garamond Variable')
  const [style, setStyle] = useState('normal')
  const [size, setSize] = useState<string | number>(1.25)
  const [weight, setWeight] = useState<string | number>(500)
  const [line, setLine] = useState<string | number>(1.55)
  const [tracking, setTracking] = useState<string | number>(0)
  const [measure, setMeasure] = useState<string | number>(44)
  function handleFamily(event: React.ChangeEvent<HTMLSelectElement>) {
    setFamily(event.currentTarget.value)
    setStyle('normal')
    setWeight(500)
  }

  function handleStyle(event: React.ChangeEvent<HTMLSelectElement>) {
    setStyle(event.currentTarget.value)
  }

  function handleSize(value: string | number) {
    setSize(value)
  }

  function handleWeight(value: string | number) {
    setWeight(value)
  }

  function handleLine(value: string | number) {
    setLine(value)
  }

  function handleTracking(value: string | number) {
    setTracking(value)
  }

  function handleMeasure(value: string | number) {
    setMeasure(value)
  }

  function handleReset() {
    setFamily('EB Garamond Variable')
    setStyle('normal')
    setSize(1.25)
    setWeight(500)
    setLine(1.55)
    setTracking(0)
    setMeasure(44)
  }

  return (
    <section>
      <Title order={3}>Adjust a reading specimen</Title>
      <Text>
        Starts with the approved reading values. Adjustments apply only here.
      </Text>
      <SimpleGrid cols={{ base: 1, xs: 2, sm: 3 }} mt="md">
        <NativeSelect
          label="Font family"
          value={family}
          onChange={handleFamily}
          data={[
            { value: 'EB Garamond Variable', label: 'EB Garamond' },
            { value: 'Cinzel Variable', label: 'Cinzel' },
            { value: 'Source Sans 3 Variable', label: 'Source Sans 3' }
          ]}
        />
        <NativeSelect
          label="Font style"
          value={style}
          onChange={handleStyle}
          data={
            family === 'Cinzel Variable'
              ? [{ value: 'normal', label: 'Upright' }]
              : [
                  { value: 'normal', label: 'Upright' },
                  { value: 'italic', label: 'Italic' }
                ]
          }
        />
        <NumberInput
          label="Font size (rem)"
          min={1}
          max={2.5}
          step={0.125}
          value={size}
          onChange={handleSize}
        />
        <NumberInput
          label="Weight"
          min={family === 'Source Sans 3 Variable' ? 200 : 400}
          max={family === 'EB Garamond Variable' ? 800 : 900}
          step={100}
          value={weight}
          onChange={handleWeight}
        />
        <NumberInput
          label="Line height"
          min={1}
          max={2.5}
          step={0.05}
          value={line}
          onChange={handleLine}
        />
        <NumberInput
          label="Letter spacing (em)"
          min={-0.05}
          max={0.2}
          step={0.01}
          value={tracking}
          onChange={handleTracking}
        />
        <NumberInput
          label="Reading measure (rem)"
          min={20}
          max={50}
          step={1}
          value={measure}
          onChange={handleMeasure}
        />
      </SimpleGrid>
      <Button mt="md" variant="default" onClick={handleReset}>
        Reset controls
      </Button>
      <div
        style={{
          ...panel,
          maxWidth: `${measure}rem`,
          fontFamily: `"${family}"`,
          fontStyle: style,
          fontSize: `${size}rem`,
          fontWeight: weight,
          lineHeight: line,
          letterSpacing: `${tracking}em`,
          textAlign: 'left',
          fontSynthesis: 'none'
        }}
      >
        <QuestionList
          items={readingSections[0].questions}
          inherit
          label="Examination questions"
        />
      </div>
    </section>
  )
}
