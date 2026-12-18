import '@fontsource-variable/eb-garamond'
import '@fontsource-variable/source-serif-4'
import '@fontsource-variable/literata'
import '@fontsource-variable/cinzel'
import '@fontsource-variable/source-sans-3'
import { Text, Title } from '@mantine/core'
import type { CSSProperties } from 'react'
import styles from './font-families.module.css'

type Role =
  | 'ceremonial'
  | 'narrative'
  | 'section'
  | 'menu'
  | 'sage'
  | 'prayer'
  | 'question'
  | 'interface'
  | 'alternative'

type TypeStyle = {
  family: string
  size: string
  weight: number
  line: number
  tracking: string
}

type System = { name: string; roles: Record<Role, TypeStyle> }

function type(
  family: string,
  size: string,
  line: number,
  tracking = '0em',
  weight = 400
): TypeStyle {
  return { family, size, weight, line, tracking }
}

function makeSystem(
  name: string,
  display: string,
  reading: string,
  functional: string,
  sizes: [string, string, string]
): System {
  return {
    name,
    roles: {
      ceremonial: type(display, sizes[0], 1.12, '0.04em'),
      narrative: type(reading, sizes[1], 1.15),
      section: type(display, '1.25rem', 1.3, '0.08em'),
      menu: type(reading, sizes[2], 1.35),
      sage: type(reading, sizes[2], 1.5),
      prayer: type(reading, sizes[2], 1.6),
      question: type(
        name.startsWith('Baseline') ? functional : reading,
        name.startsWith('Baseline') ? '1.125rem' : sizes[2],
        1.55
      ),
      interface: type(functional, '0.95rem', 1.5, '0.01em', 500),
      alternative: type('Source Sans 3 Variable', '1.125rem', 1.55)
    }
  }
}

const systems = [
  makeSystem(
    'Baseline — Instrument Serif + Inter',
    'Instrument Serif',
    'Instrument Serif',
    'Inter Variable',
    ['clamp(2rem, 8vw, 3.25rem)', '2.5rem', '1.35rem']
  ),
  makeSystem(
    'A — Classical',
    'Cinzel Variable',
    'EB Garamond Variable',
    'Source Sans 3 Variable',
    ['clamp(1.8rem, 7vw, 2.7rem)', '2.35rem', '1.3rem']
  ),
  makeSystem(
    'B — Editorial',
    'Source Serif 4 Variable',
    'Source Serif 4 Variable',
    'Source Sans 3 Variable',
    ['clamp(1.9rem, 7vw, 2.85rem)', '2.25rem', '1.2rem']
  ),
  makeSystem(
    'C — Digital',
    'Cinzel Variable',
    'Literata Variable',
    'Source Sans 3 Variable',
    ['clamp(1.8rem, 7vw, 2.7rem)', '2.2rem', '1.15rem']
  )
]
const labels: Record<Role, string> = {
  ceremonial: 'Ceremonial display',
  narrative: 'Narrative display',
  section: 'Section headings',
  menu: 'Major menu options',
  sage: 'Sage guidance',
  prayer: 'Sacred text and prayers',
  question: 'Examination questions',
  interface: 'Functional interface',
  alternative: 'Source Sans 3 reading alternative'
}

function styleFor(value: TypeStyle): CSSProperties {
  return {
    fontFamily: `"${value.family}"`,
    fontSize: value.size,
    fontWeight: value.weight,
    lineHeight: value.line,
    letterSpacing: value.tracking,
    fontStyle: 'normal'
  }
}

export function FontFamilyExploration() {
  return (
    <section>
      <Title order={3}>Font family exploration</Title>
      <Text>
        Compare the same composition across four systems. Sizes are provisional
        starting points adjusted for perceived scale, not final values. Use the
        appearance control and resize the browser to evaluate them.
      </Text>
      {systems.map(system => (
        <article className={styles.system} key={system.name}>
          <Title order={4}>{system.name}</Title>
          <div className={styles.composition}>
            <div className={styles.center}>
              <p style={styleFor(system.roles.interface)}>Pax vobiscum</p>
              <p
                className={styles.ceremonial}
                style={styleFor(system.roles.ceremonial)}
              >
                Examination of Conscience
              </p>
              <p style={styleFor(system.roles.sage)}>
                Of all the journeys you may undertake, none is greater than the
                journey toward God.
              </p>
              <div className={styles.ornament} aria-hidden="true">
                †
              </div>
              <p style={styleFor(system.roles.menu)}>Begin Examination</p>
              <p style={styleFor(system.roles.menu)}>
                Married &nbsp; · &nbsp; Single
              </p>
            </div>
            <p
              className={styles.narrative}
              style={styleFor(system.roles.narrative)}
            >
              A journey toward God
            </p>
            <p style={styleFor(system.roles.interface)}>The Ten Commandments</p>
            <p
              className={styles.sectionHeading}
              style={styleFor(system.roles.section)}
            >
              First commandment
            </p>
            <p style={styleFor(system.roles.sage)}>
              Consider the place God holds in your life.
            </p>
            <p style={styleFor(system.roles.prayer)}>
              Our Father, who art in heaven, hallowed be thy name. Thy kingdom
              come, thy will be done on earth as it is in heaven.
            </p>
            <div
              className={styles.questions}
              style={styleFor(system.roles.question)}
            >
              <p>Have I made time for prayer?</p>
              <p>
                Have I listened attentively to others, especially when their
                needs interrupted my plans?
              </p>
            </div>
            <p
              className={styles.alternativeLabel}
              style={styleFor(system.roles.interface)}
            >
              Reading alternative · Source Sans 3
            </p>
            <div
              className={styles.questions}
              style={styleFor(system.roles.alternative)}
            >
              <p>Have I made time for prayer?</p>
              <p>
                Have I listened attentively to others, especially when their
                needs interrupted my plans?
              </p>
            </div>
            <p
              className={styles.navigation}
              style={styleFor(system.roles.interface)}
            >
              All sections <span>Next →</span>
            </p>
          </div>
          <details className={styles.settings}>
            <summary>Typography settings for every role</summary>
            <dl>
              {(Object.keys(system.roles) as Role[]).map(role => {
                const value = system.roles[role]

                return (
                  <div key={role}>
                    <dt>{labels[role]}</dt>
                    <dd>
                      {value.family} · {value.size} · {value.weight} · line
                      height {value.line} · letter spacing {value.tracking}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </details>
        </article>
      ))}
    </section>
  )
}
