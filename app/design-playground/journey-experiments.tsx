import { NativeSelect, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import type { CSSProperties } from 'react'
import { useId, useState } from 'react'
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
import { ViewportPreview } from './viewport-preview'

const displaySizes = [
  { name: 'A — Restrained', value: 'clamp(1.75rem, 5vw, 2.5rem)' },
  { name: 'B — Grand', value: 'clamp(2rem, 6vw, 3.5rem)' },
  { name: 'C — Monumental', value: 'clamp(2.25rem, 8vw, 4.5rem)' }
]
const functionalSystems = [
  {
    name: 'A — Compact',
    navigation: '0.875rem',
    supporting: '0.875rem',
    context: '0.75rem',
    progress: '0.75rem',
    metadata: '0.75rem'
  },
  {
    name: 'B — Balanced',
    navigation: '1rem',
    supporting: '1rem',
    context: '0.875rem',
    progress: '0.875rem',
    metadata: '0.875rem'
  },
  {
    name: 'C — Spacious',
    navigation: '1.125rem',
    supporting: '1.125rem',
    context: '1rem',
    progress: '1rem',
    metadata: '1rem'
  }
]
type Settings = {
  display: string
  weight: number
  menuFamily: string
  menuSize: string
  system: number
}

const reference: Settings = {
  display: displaySizes[1].value,
  weight: 500,
  menuFamily: literary,
  menuSize: '1.5rem',
  system: 1
}
const studies = [
  'Complete composition',
  'Ceremonial display size',
  'Ceremonial display weight',
  'Menu typeface',
  'Menu size',
  'Functional typography'
]

export function JourneyExperiments() {
  const [study, setStudy] = useState(studies[0])
  const [display, setDisplay] = useState(reference.display)
  const [weight, setWeight] = useState('500')
  const [menuFamily, setMenuFamily] = useState(literary)
  const [menuSize, setMenuSize] = useState('1.5rem')
  const [system, setSystem] = useState('1')
  function handleStudy(e: React.ChangeEvent<HTMLSelectElement>) {
    setStudy(e.currentTarget.value)
  }

  function handleDisplay(e: React.ChangeEvent<HTMLSelectElement>) {
    setDisplay(e.currentTarget.value)
  }

  function handleWeight(e: React.ChangeEvent<HTMLSelectElement>) {
    setWeight(e.currentTarget.value)
  }

  function handleMenuFamily(e: React.ChangeEvent<HTMLSelectElement>) {
    setMenuFamily(e.currentTarget.value)
  }

  function handleMenuSize(e: React.ChangeEvent<HTMLSelectElement>) {
    setMenuSize(e.currentTarget.value)
  }

  function handleSystem(e: React.ChangeEvent<HTMLSelectElement>) {
    setSystem(e.currentTarget.value)
  }

  const selected: Settings = {
    display,
    weight: Number(weight),
    menuFamily,
    menuSize,
    system: Number(system)
  }

  return (
    <Stack gap="xl" mt="xl">
      <Title order={3}>Journey typography experiments</Title>
      <Text>
        Literary typography is approved. Ceremonial, menu and functional values
        shown here are experimental. Choose a study and viewport; wide previews
        scroll horizontally.
      </Text>
      <NativeSelect
        label="Typography study"
        value={study}
        onChange={handleStudy}
        data={studies}
      />
      {study === 'Complete composition' && (
        <SimpleGrid cols={{ base: 1, sm: 2 }}>
          <NativeSelect
            label="Ceremonial display size"
            value={display}
            onChange={handleDisplay}
            data={displaySizes.map(item => ({
              value: item.value,
              label: `${item.name} · ${item.value}`
            }))}
          />
          <NativeSelect
            label="Ceremonial display weight"
            value={weight}
            onChange={handleWeight}
            data={['400', '500', '600']}
          />
          <NativeSelect
            label="Menu typeface"
            value={menuFamily}
            onChange={handleMenuFamily}
            data={[
              { value: literary, label: 'EB Garamond' },
              { value: functional, label: 'Source Sans 3' }
            ]}
          />
          <NativeSelect
            label="Menu size"
            value={menuSize}
            onChange={handleMenuSize}
            data={['1.25rem', '1.5rem', '1.75rem']}
          />
          <NativeSelect
            label="Functional typography system"
            value={system}
            onChange={handleSystem}
            data={functionalSystems.map((item, i) => ({
              value: `${i}`,
              label: item.name
            }))}
          />
        </SimpleGrid>
      )}
      <ViewportPreview
        scrollKey={`${study}|${display}|${weight}|${menuFamily}|${menuSize}|${system}`}
      >
        <StudyPreview study={study} selected={selected} />
      </ViewportPreview>
    </Stack>
  )
}

function StudyPreview({
  study,
  selected
}: {
  study: string
  selected: Settings
}) {
  return (
    <main style={{ padding: '1rem', color: 'var(--mantine-color-text)' }}>
      {study === 'Complete composition' && (
        <>
          <h2 style={{ fontFamily: functional }}>
            Complete composition · experimental settings
          </h2>
          <Journey settings={selected} />
        </>
      )}
      {study === 'Ceremonial display size' &&
        displaySizes.map(item => (
          <div key={item.name}>
            <h2 style={{ fontFamily: functional }}>
              {item.name} · {item.value}
            </h2>
            <CeremonialScreens
              settings={{ ...reference, display: item.value }}
            />
          </div>
        ))}
      {study === 'Ceremonial display weight' &&
        [400, 500, 600].map(weight => (
          <div key={weight}>
            <h2 style={{ fontFamily: functional }}>
              {weight === 400
                ? 'A — Regular'
                : weight === 500
                  ? 'B — Medium'
                  : 'C — Semibold'}{' '}
              · {weight}
            </h2>
            <CeremonialScreens settings={{ ...reference, weight }} />
          </div>
        ))}
      {study === 'Menu typeface' &&
        [
          { name: 'A — EB Garamond', family: literary },
          { name: 'B — Source Sans 3', family: functional }
        ].map(item => (
          <div key={item.name}>
            <h2 style={{ fontFamily: functional }}>{item.name} · 24px / 500</h2>
            <MenuScreens settings={{ ...reference, menuFamily: item.family }} />
          </div>
        ))}
      {study === 'Menu size' &&
        ['1.25rem', '1.5rem', '1.75rem'].map((size, i) => (
          <div key={size}>
            <h2 style={{ fontFamily: functional }}>
              {['A — Restrained', 'B — Expressive', 'C — Prominent'][i]} ·{' '}
              {size}
            </h2>
            <MenuScreens settings={{ ...reference, menuSize: size }} />
          </div>
        ))}
      {study === 'Functional typography' &&
        functionalSystems.map((item, i) => (
          <div key={item.name}>
            <h2 style={{ fontFamily: functional }}>{item.name}</h2>
            <QuestionsScreen settings={{ ...reference, system: i }} />
          </div>
        ))}
    </main>
  )
}

function displayStyle(settings: Settings): CSSProperties {
  return {
    fontFamily: '"Cinzel Variable"',
    fontSize: settings.display,
    fontWeight: settings.weight,
    lineHeight: 1.2,
    letterSpacing: '0.025em',
    textTransform: 'uppercase',
    color: 'var(--mantine-color-text)',
    overflowWrap: 'anywhere',
    margin: '1rem 0'
  }
}

function menuStyle(settings: Settings): CSSProperties {
  return {
    fontFamily: settings.menuFamily,
    fontSize: settings.menuSize,
    fontWeight: 500,
    lineHeight: 1.35
  }
}

const control: CSSProperties = {
  minHeight: '2.75rem',
  padding: '0.5rem 1rem',
  background: 'transparent',
  border: '1px solid var(--mantine-color-default-border)',
  color: 'var(--mantine-color-text)',
  cursor: 'pointer'
}
function sectionLabel(label: string) {
  return (
    <p
      style={{
        fontFamily: functional,
        fontSize: '0.875rem',
        margin: '0 0 1rem'
      }}
    >
      {label}
    </p>
  )
}

function HomeScreen({ settings }: { settings: Settings }) {
  return (
    <article style={panel}>
      {sectionLabel('Home')}
      <div style={{ textAlign: 'center' }}>
        <p style={{ ...voice('1.375rem'), fontStyle: 'italic' }}>
          Pax vobiscum.
        </p>
        <h3 style={displayStyle(settings)}>Examination of Conscience</h3>
        <p style={voice('1.5rem')}>
          Of all the journeys you may undertake, none is greater than the
          journey toward God.
        </p>
        <button type="button" style={{ ...control, ...menuStyle(settings) }}>
          Begin Examination
        </button>
      </div>
    </article>
  )
}

function SelectionScreen({ settings }: { settings: Settings }) {
  const [choice, setChoice] = useState('Married')
  const groupName = useId()
  function handleChoice(e: React.ChangeEvent<HTMLInputElement>) {
    setChoice(e.currentTarget.value)
  }

  return (
    <article style={panel}>
      {sectionLabel('State of life')}
      <h3 style={heading}>Choose your state of life</h3>
      <fieldset style={{ border: 0, padding: 0 }}>
        <legend
          style={{
            fontFamily: functional,
            fontSize: functionalSystems[settings.system].context
          }}
        >
          State of life
        </legend>
        {['Married', 'Single'].map(item => (
          <label
            key={item}
            style={{
              ...menuStyle(settings),
              display: 'flex',
              alignItems: 'center',
              minHeight: '3rem',
              gap: '0.75rem',
              cursor: 'pointer'
            }}
          >
            <input
              type="radio"
              name={groupName}
              value={item}
              checked={choice === item}
              onChange={handleChoice}
            />
            {item}
          </label>
        ))}
      </fieldset>
    </article>
  )
}

function IntroScreen({
  settings,
  long = false
}: {
  settings: Settings
  long?: boolean
}) {
  return (
    <article style={panel}>
      {sectionLabel(
        long
          ? 'Examination introduction · long title'
          : 'Examination introduction · short title'
      )}
      <h3 style={displayStyle(settings)}>
        {long
          ? 'An Examination of Conscience for Married Persons'
          : 'Ten Commandments'}
      </h3>
      <p style={voice('1.5rem')}>{guidance}</p>
    </article>
  )
}

function TransitionScreen({ settings }: { settings: Settings }) {
  return (
    <article style={panel}>
      {sectionLabel('Journey transition')}
      <h3 style={displayStyle(settings)}>Your Reflections</h3>
      <p style={voice('1.5rem')}>
        Take time to reflect on the questions you have marked.
      </p>
    </article>
  )
}

function QuestionsScreen({ settings }: { settings: Settings }) {
  const sizes = functionalSystems[settings.system]

  return (
    <article style={panel}>
      {sectionLabel('Examination questions')}
      <nav
        aria-label="Examination navigation"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '0.5rem',
          flexWrap: 'wrap'
        }}
      >
        <button
          type="button"
          style={{
            ...control,
            fontFamily: functional,
            fontSize: sizes.navigation,
            fontWeight: 500
          }}
        >
          All sections
        </button>
        <button
          type="button"
          style={{
            ...control,
            fontFamily: functional,
            fontSize: sizes.navigation,
            fontWeight: 500
          }}
        >
          Next
        </button>
      </nav>
      <p
        style={{
          fontFamily: functional,
          fontSize: sizes.context,
          fontWeight: 500
        }}
      >
        Catholic Social Teaching
      </p>
      <h3 style={heading}>Solidarity</h3>
      <p
        style={{
          fontFamily: functional,
          fontSize: sizes.progress,
          fontWeight: 500
        }}
      >
        Section 1 of 7
      </p>
      <p
        style={{
          fontFamily: functional,
          fontSize: sizes.supporting,
          fontWeight: 400
        }}
      >
        Mark questions you would like to reflect on.
      </p>
      <p
        style={{
          fontFamily: functional,
          fontSize: sizes.metadata,
          fontWeight: 400
        }}
      >
        Your marked questions are available in Your Reflections.
      </p>
      <p style={voice('1.5rem')}>{guidance}</p>
      <p style={{ ...voice('1.375rem'), lineHeight: 1.8 }}>{prayer}</p>
      <ReadingQuestions />
    </article>
  )
}

function CeremonialScreens({ settings }: { settings: Settings }) {
  return (
    <>
      <HomeScreen settings={settings} />
      <IntroScreen settings={settings} />
      <IntroScreen settings={settings} long />
      <TransitionScreen settings={settings} />
    </>
  )
}

function MenuScreens({ settings }: { settings: Settings }) {
  return (
    <>
      <HomeScreen settings={settings} />
      <SelectionScreen settings={settings} />
    </>
  )
}

function Journey({ settings }: { settings: Settings }) {
  return (
    <>
      <HomeScreen settings={settings} />
      <SelectionScreen settings={settings} />
      <IntroScreen settings={settings} long />
      <QuestionsScreen settings={settings} />
    </>
  )
}
