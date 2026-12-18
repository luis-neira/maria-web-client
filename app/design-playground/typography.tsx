import {
  Button,
  NativeSelect,
  NumberInput,
  SimpleGrid,
  Text,
  Title
} from '@mantine/core'
import { useState } from 'react'
import { RoleText, RoleTitle } from '../typography'
import { JourneyExperiments } from './journey-experiments'
import { QuestionList } from './question-list'
import { readingSections } from './reading-content'
import {
  functional,
  guidance,
  heading,
  panel,
  prayer,
  ReadingQuestions,
  voice
} from './typography-foundation'
import { ViewportPreview } from './viewport-preview'

export function ApprovedTypography() {
  return (
    <section>
      <Title order={3}>Approved typography foundation</Title>
      <TypographySpecimens />
      <ViewportPreview scrollKey="foundations">
        <TypographySpecimens />
      </ViewportPreview>
    </section>
  )
}

function TypographySpecimens() {
  return (
    <div>
      <Text>Ceremonial title</Text>
      <RoleTitle order={4} variant="ceremonial-title">
        Examination of Conscience
      </RoleTitle>
      <Text>Chapter heading</Text>
      <RoleTitle order={4} variant="chapter-heading">
        The First Commandment
      </RoleTitle>
      <Text>Literary page heading</Text>
      <RoleTitle order={4} variant="literary-page-heading">
        In the presence of God
      </RoleTitle>
      <Text>Subordinate section heading</Text>
      <RoleTitle order={4} variant="subordinate-section-heading">
        Reflections
      </RoleTitle>
      <Text>Sage guidance</Text>
      <RoleText variant="sage-guidance">
        Consider the place God holds in your life.
      </RoleText>
      <Text>Primary menu choice</Text>
      <RoleText variant="primary-menu-choice">Begin Examination</RoleText>
      <Text>Latin greeting</Text>
      <RoleText variant="latin-greeting">Pax vobiscum</RoleText>
      <Text>Prayer</Text>
      <RoleText variant="prayer">Our Father, who art in heaven.</RoleText>
      <Text>Examination question</Text>
      <RoleText variant="examination-question">
        Have I made time for prayer?
      </RoleText>
      <Text>Navigation</Text>
      <RoleText variant="navigation">Continue</RoleText>
      <Text>Supporting text</Text>
      <RoleText variant="supporting-text">Take your time.</RoleText>
      <Text>Context label</Text>
      <RoleText variant="context-label">First Commandment</RoleText>
      <Text>Eyebrow label</Text>
      <RoleText variant="eyebrow-label">Before we begin</RoleText>
      <Text>Progress indicator</Text>
      <RoleText variant="progress-indicator">Step 1 of 3</RoleText>
      <Text>Metadata</Text>
      <RoleText variant="metadata">Visited</RoleText>
    </div>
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
