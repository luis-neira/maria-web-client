import '@fontsource-variable/cinzel'
import '@fontsource-variable/eb-garamond'
import '@fontsource-variable/eb-garamond/wght-italic.css'
import '@fontsource-variable/source-sans-3'
import '@fontsource-variable/source-sans-3/wght-italic.css'
import {
  AppShell,
  Box,
  Code,
  SimpleGrid,
  Stack,
  Tabs,
  Text,
  Title,
  useMantineTheme
} from '@mantine/core'
import {
  useFocusWithin,
  useScrollDirection,
  useWindowScroll
} from '@mantine/hooks'
import homeStyles from '../home/routes/home.module.css'
import { AppearanceControl } from '../root'
import styles from './playground.module.css'
import {
  ApprovedTypography,
  TypographyExperiments,
  TypographyPattern
} from './typography'

const areas = ['Foundations', 'Components', 'Patterns', 'Experiments'] as const
const semanticColors = [
  ['Body', '--mantine-color-body'],
  ['Text', '--mantine-color-text'],
  ['Dimmed', '--mantine-color-dimmed'],
  ['Anchor', '--mantine-color-anchor'],
  ['Surface', '--app-surface'],
  ['Border', '--mantine-color-default-border'],
  ['Gold', '--app-gold'],
  ['Selected', '--app-selected']
] as const

export default function Playground() {
  const [scroll] = useWindowScroll()
  const direction = useScrollDirection()
  const { ref: headerRef, focused } = useFocusWithin()

  return (
    <AppShell
      header={{
        height:
          'calc(max(var(--mantine-spacing-md), env(safe-area-inset-top)) + 3rem + var(--mantine-spacing-md))',
        collapsed: direction === 'down' && scroll.y > 120 && !focused,
        offset: false
      }}
    >
      <AppShell.Header
        ref={headerRef}
        withBorder={false}
        style={{
          boxShadow: scroll.y > 0 ? 'var(--mantine-shadow-sm)' : 'none'
        }}
      >
        <AppearanceControl />
      </AppShell.Header>
      <Stack
        gap="xl"
        style={{
          width: 'min(56rem, calc(100vw - 2rem))',
          position: 'relative',
          left: '50%',
          transform: 'translateX(-50%)'
        }}
      >
        <div>
          <Title>Design playground</Title>
          <Text c="dimmed">
            Development only · Use the appearance control above to preview light
            and dark.
          </Text>
        </div>
        <Tabs defaultValue="Foundations" keepMounted={false}>
          <Tabs.List aria-label="Playground areas">
            {areas.map(area => (
              <Tabs.Tab key={area} value={area}>
                {area}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          <Tabs.Panel value="Foundations" pt="xl">
            <Foundations />
          </Tabs.Panel>
          <Tabs.Panel value="Components" pt="xl">
            <Title order={2}>Components</Title>
            <Text>
              Existing reusable components and their supported states will be
              demonstrated here.
            </Text>
          </Tabs.Panel>
          <Tabs.Panel value="Patterns" pt="xl">
            <Title order={2}>Patterns</Title>
            <TypographyPattern />
          </Tabs.Panel>
          <Tabs.Panel value="Experiments" pt="xl">
            <Title order={2}>Experiments</Title>
            <Text>
              Experiments are proposals, not approved design decisions. They
              remain isolated until explicitly approved.
            </Text>
            <TypographyExperiments />
          </Tabs.Panel>
        </Tabs>
      </Stack>
    </AppShell>
  )
}

function Foundations() {
  const theme = useMantineTheme()

  return (
    <Stack gap="xl">
      <section>
        <Title order={2}>Color palette</Title>
        <Text c="dimmed">
          Semantic colors reflect the current appearance; Venetian Red shows the
          theme scale.
        </Text>
        <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="sm" mt="md">
          {semanticColors.map(([name, variable]) => (
            <div key={variable}>
              <Box
                className={styles.swatch}
                style={{ background: `var(${variable})` }}
              />
              <Text size="sm">{name}</Text>
              <Code>{variable}</Code>
            </div>
          ))}
          {theme.colors.venetianRed.map((color, index) => (
            <div key={color}>
              <Box className={styles.swatch} style={{ background: color }} />
              <Text size="sm">Venetian Red {index}</Text>
              <Code>{color}</Code>
            </div>
          ))}
        </SimpleGrid>
      </section>
      <ApprovedTypography />
      <section>
        <Title order={2}>Spacing</Title>
        {Object.entries(theme.spacing).map(([name, value]) => (
          <div className={styles.measure} key={name}>
            <Code>
              {name}: {value}
            </Code>
            <div className={styles.spacing} style={{ width: value }} />
          </div>
        ))}
      </section>
      <section>
        <Title order={2}>Border radii</Title>
        <Text>Default: {theme.defaultRadius}</Text>
        <SimpleGrid cols={{ base: 2, sm: 3 }} mt="md">
          {Object.entries(theme.radius).map(([name, value]) => (
            <div key={name}>
              <Box className={styles.sample} style={{ borderRadius: value }} />
              <Code>
                {name}: {value}
              </Code>
            </div>
          ))}
        </SimpleGrid>
      </section>
      <section>
        <Title order={2}>Shadows</Title>
        <Text c="dimmed">
          Mantine theme defaults; not a recommendation to use shadows in a
          screen.
        </Text>
        <SimpleGrid cols={{ base: 2, sm: 3 }} mt="md">
          {Object.entries(theme.shadows).map(([name, value]) => (
            <div key={name}>
              <Box className={styles.sample} style={{ boxShadow: value }} />
              <Code>{name}</Code>
            </div>
          ))}
        </SimpleGrid>
      </section>
      <section>
        <Title order={2}>Ornamentation</Title>
        <Text c="dimmed">
          The existing home separator and selection ornament.
        </Text>
        <div className={homeStyles.homeSeparator} aria-hidden="true">
          <span />
        </div>
        <Text ta="center">† &nbsp; Selection &nbsp; †</Text>
      </section>
      <section>
        <Title order={2}>Motion and transitions</Title>
        <Text>
          Home entrance: 400 ms fade, with staggered 100 ms and 200 ms delays.
          Preparation recognition: 400 ms. Navigation loading notice: 150 ms.
        </Text>
        <Text c="dimmed">
          Existing motion respects reduced-motion preferences.
        </Text>
        <div className={homeStyles.homeEntering}>
          <Text className={homeStyles.homeGreeting}>Home entrance example</Text>
        </div>
      </section>
    </Stack>
  )
}
