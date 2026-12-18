import {
  Button,
  NativeSelect,
  NumberInput,
  SimpleGrid,
  Stack,
  Text,
  Title
} from '@mantine/core'
import { useState } from 'react'
import { Bookmark } from '../examination/components/bookmark'
import overview from '../examination/routes/overview/overview.module.css'
import home from '../home/routes/home.module.css'
import { FontFamilyExploration } from './font-families'
import styles from './typography.module.css'

const questions = [
  'Have I made time for prayer?',
  'Have I listened attentively to others, especially when their needs interrupted my plans?',
  'Have I acted with patience?',
  'Have I been honest in my words and in the promises I have made to others?',
  'Have I made room for silence and reflection?',
  'Have I treated the people entrusted to my care with kindness and respect?',
  'Have I overlooked opportunities to help someone in need?',
  'Have I taken responsibility for the consequences of my choices?'
]
const baseline: {
  family: string
  size: string | number
  weight: string | number
  line: string | number
  tracking: string | number
  measure: string | number
} = {
  family: 'sans',
  size: 1.125,
  weight: 400,
  line: 1.6,
  tracking: 0,
  measure: 38
}
const scales = [
  {
    name: 'A — Restrained',
    display: '2.5rem',
    section: '1.35rem',
    menu: '1.3rem',
    reading: '1.125rem'
  },
  {
    name: 'B — Editorial',
    display: '3.5rem',
    section: '1.55rem',
    menu: '1.5rem',
    reading: '1.25rem'
  },
  {
    name: 'C — Monumental',
    display: '5rem',
    section: '1.8rem',
    menu: '1.7rem',
    reading: '1.25rem'
  }
]

export function TypographyExperiments() {
  const [settings, setSettings] = useState(baseline)
  function handleFamily(value: string | null) {
    if (value) {
      setSettings(current => ({ ...current, family: value, weight: 400 }))
    }
  }

  function handleSize(value: string | number) {
    setSettings(current => ({ ...current, size: value }))
  }

  function handleWeight(value: string | number) {
    setSettings(current => ({ ...current, weight: value }))
  }

  function handleLine(value: string | number) {
    setSettings(current => ({ ...current, line: value }))
  }

  function handleTracking(value: string | number) {
    setSettings(current => ({ ...current, tracking: value }))
  }

  function handleMeasure(value: string | number) {
    setSettings(current => ({ ...current, measure: value }))
  }

  function handleReset() {
    setSettings(baseline)
  }

  return (
    <Stack gap="xl" mt="xl" className={styles.experiments}>
      <section>
        <Title order={3}>Typography experiments</Title>
        <Text>
          These studies are provisional. Questions are illustrative fixtures,
          not curated theological content. Use the appearance control and resize
          the browser to compare.
        </Text>
      </section>
      <FontFamilyExploration />
      <section>
        <Title order={3}>Current baseline</Title>
        <Text c="dimmed">
          Existing home and question styles, without experimental overrides.
          Production uses uppercase Latin and italic guidance; the studies below
          explore italic Latin and upright sage guidance.
        </Text>
        <div className={styles.specimen}>
          <Text className={home.homeGreeting}>Pax vobiscum</Text>
          <Title order={4} className={home.homeTitle}>
            Examination of Conscience
          </Title>
          <Text className={home.homeWelcome}>
            Of all the journeys you may undertake, none is greater than the
            journey toward God.
          </Text>
          <Text c="dimmed" size="sm">
            Faith, hope and charity
          </Text>
          <Title order={4}>First commandment</Title>
          <QuestionList items={questions.slice(0, 2)} />
          <Button variant="subtle">All sections</Button>
        </div>
      </section>
      <section>
        <Title order={3}>Reading typography — Q153.1</Title>
        <Text>
          Compare A with B for perceived size and density, then B with C for
          scale. All use the same questions, spacing and indicators.
        </Text>
        <div className={styles.comparisons}>
          <Reading
            name="A — Sans baseline"
            family="var(--mantine-font-family)"
            size="clamp(1.125rem, 2vw, 1.375rem)"
          />
          <Reading
            name="B — Serif comparable"
            family="var(--mantine-font-family-headings)"
            size="1.375rem"
          />
          <Reading
            name="C — Serif editorial"
            family="var(--mantine-font-family-headings)"
            size="1.625rem"
          />
        </div>
      </section>
      <section>
        <Title order={3}>Adjust a reading specimen</Title>
        <Text c="dimmed">
          Changes apply only to this specimen. Instrument Serif supports weight
          400; Inter supports 100–900.
        </Text>
        <SimpleGrid cols={{ base: 1, xs: 2, sm: 3 }} mt="md">
          <NativeSelect
            label="Font family"
            value={settings.family}
            onChange={event => handleFamily(event.currentTarget.value)}
            data={[
              { value: 'sans', label: 'Inter Variable' },
              { value: 'serif', label: 'Instrument Serif' }
            ]}
          />
          <NumberInput
            label="Font size (rem)"
            min={1}
            max={2.5}
            step={0.125}
            decimalScale={3}
            value={settings.size}
            onChange={handleSize}
          />
          <NumberInput
            label="Weight"
            min={settings.family === 'serif' ? 400 : 100}
            max={settings.family === 'serif' ? 400 : 900}
            step={100}
            value={settings.weight}
            onChange={handleWeight}
          />
          <NumberInput
            label="Line height"
            min={1}
            max={2.5}
            step={0.1}
            decimalScale={2}
            value={settings.line}
            onChange={handleLine}
          />
          <NumberInput
            label="Letter spacing (em)"
            min={-0.05}
            max={0.2}
            step={0.01}
            decimalScale={2}
            value={settings.tracking}
            onChange={handleTracking}
          />
          <NumberInput
            label="Reading measure (rem)"
            min={20}
            max={50}
            step={1}
            value={settings.measure}
            onChange={handleMeasure}
          />
        </SimpleGrid>
        <Button mt="md" variant="default" onClick={handleReset}>
          Reset controls
        </Button>
        <div
          className={styles.specimen}
          style={{
            maxWidth: `${settings.measure}rem`,
            fontFamily:
              settings.family === 'serif'
                ? 'var(--mantine-font-family-headings)'
                : 'var(--mantine-font-family)',
            fontSize: `${settings.size}rem`,
            fontWeight: settings.weight,
            lineHeight: settings.line,
            letterSpacing: `${settings.tracking}em`
          }}
        >
          <QuestionList items={questions} inherit />
        </div>
      </section>
      <section>
        <Title order={3}>Display and section typography</Title>
        <Text>
          Identical text in natural capitalization and expanded capitals; short
          and long titles wrap naturally.
        </Text>
        {[
          'Examination of Conscience',
          'The Examination of Conscience According to the Ten Commandments'
        ].map(title => (
          <div className={styles.specimen} key={title}>
            <p className={styles.display}>{title}</p>
            <p className={`${styles.display} ${styles.capitals}`}>{title}</p>
          </div>
        ))}
        <div className={styles.specimen}>
          <Text size="sm" c="dimmed">
            The Ten Commandments
          </Text>
          <h4 className={styles.sectionHeading}>First commandment</h4>
          <Text>Faith, hope and charity</Text>
          <p className={styles.sage}>
            Consider the place God holds in your life.
          </p>
          <QuestionList items={questions.slice(0, 3)} inherit />
        </div>
      </section>
      <section>
        <Title order={3}>Voices and sacred texts</Title>
        <Text>
          Compare size and spacing in the two upright prayer treatments. The
          Latin greeting alone uses italic.
        </Text>
        <div className={styles.specimen}>
          <p className={styles.latin}>Pax vobiscum.</p>
          <p className={styles.display}>Examination of Conscience</p>
          <p className={styles.sage}>
            Consider the place God holds in your life.
          </p>
          <p className={styles.prayer}>
            Our Father, who art in heaven, hallowed be thy name. Thy kingdom
            come, thy will be done on earth as it is in heaven.
          </p>
          <p className={styles.prayerIndented}>
            Our Father, who art in heaven, hallowed be thy name. Thy kingdom
            come, thy will be done on earth as it is in heaven.
          </p>
          <QuestionList items={questions.slice(0, 2)} inherit />
          <Text size="sm" c="dimmed">
            Illustrative supporting explanation
          </Text>
          <Button variant="subtle">Next</Button>
        </div>
      </section>
      <section>
        <Title order={3}>Candidate type scales</Title>
        <Text>
          Illustrative values only, not production tokens. Display / section /
          menu / reading sizes are shown for each candidate.
        </Text>
        {scales.map(scale => (
          <div className={styles.specimen} key={scale.name}>
            <Title order={4}>{scale.name}</Title>
            <Text size="sm">
              {scale.display} / {scale.section} / {scale.menu} / {scale.reading}
              ; support 0.875rem; label 0.75rem; navigation 1rem
            </Text>
            <p className={styles.label}>The Ten Commandments</p>
            <p
              className={styles.display}
              style={{ fontSize: `clamp(2rem, 8vw, ${scale.display})` }}
            >
              Examination of Conscience
            </p>
            <p
              className={styles.sectionHeading}
              style={{ fontSize: scale.section }}
            >
              First commandment
            </p>
            <p className={styles.menu} style={{ fontSize: scale.menu }}>
              Begin Examination
            </p>
            <p className={styles.sage} style={{ fontSize: scale.reading }}>
              Consider the place God holds in your life.
            </p>
            <p className={styles.prayer} style={{ fontSize: scale.reading }}>
              Our Father, who art in heaven, hallowed be thy name.
            </p>
            <p style={{ fontSize: scale.reading }}>{questions[0]}</p>
            <Text size="sm" c="dimmed">
              Illustrative supporting explanation
            </Text>
            <Button variant="subtle">Next</Button>
          </div>
        ))}
      </section>
      <section>
        <Title order={3}>Complete composition</Title>
        <Text>
          Typography study only; controls use temporary demonstration state.
        </Text>
        <div className={styles.specimen}>
          <div className={styles.center}>
            <p className={styles.latin}>Pax vobiscum.</p>
            <p className={styles.display}>Examination of Conscience</p>
            <p className={styles.sage}>
              Of all the journeys you may undertake, none is greater than the
              journey toward God.
            </p>
            <p className={styles.menu}>Begin Examination</p>
            <p className={styles.menu}>Married</p>
          </div>
          <Text size="sm" c="dimmed">
            The Ten Commandments
          </Text>
          <h4 className={styles.sectionHeading}>First commandment</h4>
          <p className={styles.sage}>
            Consider the place God holds in your life.
          </p>
          <QuestionList items={questions.slice(0, 4)} inherit />
          <p className={styles.prayer}>
            Our Father, who art in heaven, hallowed be thy name. Thy kingdom
            come, thy will be done on earth as it is in heaven.
          </p>
          <Button variant="subtle">Next</Button>
        </div>
      </section>
    </Stack>
  )
}

function Reading({
  name,
  family,
  size
}: {
  name: string
  family: string
  size: string
}) {
  return (
    <div className={styles.specimen}>
      <Title order={4}>{name}</Title>
      <Text size="sm" c="dimmed">
        Illustrative supporting explanation
      </Text>
      <div style={{ fontFamily: family, fontSize: size, lineHeight: 1.6 }}>
        <QuestionList items={questions} inherit />
      </div>
    </div>
  )
}

function QuestionList({
  items,
  inherit = false
}: {
  items: string[]
  inherit?: boolean
}) {
  const [marked, setMarked] = useState<string[]>([])
  function handleMark(event: React.MouseEvent<HTMLButtonElement>) {
    const question = event.currentTarget.value
    setMarked(current =>
      current.includes(question)
        ? current.filter(item => item !== question)
        : [...current, question]
    )
  }

  return (
    <ul className={overview.questionList} aria-label="Illustrative questions">
      {items.map(question => (
        <li
          className={`${overview.question} ${inherit ? styles.inheritQuestion : ''}`}
          key={question}
        >
          {question}
          <button
            type="button"
            className={overview.markButton}
            aria-label={`Mark for reflection: ${question}`}
            aria-pressed={marked.includes(question)}
            value={question}
            onClick={handleMark}
          >
            <Bookmark
              marked={marked.includes(question)}
              className={overview.bookmark}
            />
          </button>
        </li>
      ))}
    </ul>
  )
}
