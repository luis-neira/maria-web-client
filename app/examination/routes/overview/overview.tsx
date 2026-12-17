import { Button, Group, NativeSelect, Stack, Text, Title } from '@mantine/core'
import type { CatalogEntry } from '@services/examination-catalog'
import { type ChangeEvent, useCallback, useEffect, useId, useRef } from 'react'
import {
  href,
  Link,
  Navigate,
  type ShouldRevalidateFunctionArgs,
  useLoaderData,
  useLocation,
  useNavigate,
  useParams,
  useRevalidator
} from 'react-router'
import { clientDependencies } from '../../../client-dependencies'
import { LoadFailure } from '../../components/load-failure'
import type { Question, Section } from '../../examination-content'
import type { MarkedReflection } from '../../session/session'
import { useExaminationSession } from '../examination-layout'
import { examinationWorkspacePath } from '../route-ids'
import styles from './overview.module.css'
import { createOverviewLoader } from './overview-loader'

export const clientLoader = createOverviewLoader(clientDependencies)

export function shouldRevalidate({
  currentParams,
  nextParams,
  currentUrl,
  nextUrl,
  defaultShouldRevalidate
}: ShouldRevalidateFunctionArgs) {
  if (currentParams.examination !== nextParams.examination) {
    return true
  }

  if (
    currentUrl.pathname !== nextUrl.pathname ||
    currentUrl.search !== nextUrl.search
  ) {
    return false
  }

  return defaultShouldRevalidate
}

const descriptions: Partial<Record<CatalogEntry['resourceType'], string>> = {
  commandments: 'Reflect on the commandments.',
  'church-precepts': 'Reflect on the precepts of the Church.',
  'order-of-penance': 'Reflect on the questions and sayings of the Gospel.',
  'social-teaching-themes': 'Reflect on our responsibilities to others.'
}

function sectionId(section: Section) {
  return section.key.split('/').at(-1)
}

function overviewPath(entry?: CatalogEntry, section?: Section) {
  return href(examinationWorkspacePath, {
    examination: entry?.resourceType,
    section: section && sectionId(section)
  })
}

function focusHeading(heading: HTMLHeadingElement | null) {
  heading?.focus({ preventScroll: true })
}

export default function ExaminationOverview() {
  const { examination, section } = useParams()
  const { pathname, search, state } = useLocation()
  const navigate = useNavigate()
  const reviewing = new URLSearchParams(search).has('review')
  const concluding = new URLSearchParams(search).has('conclusion')
  const {
    confirmedStateOfLifeKey,
    session,
    onToggleMark,
    onSectionOpened,
    onExaminationOpened,
    onChangeStateOfLife
  } = useExaminationSession()
  const { catalog, entry, content } = useLoaderData<typeof clientLoader>()
  const { revalidate } = useRevalidator()
  const visitedSections = session?.visitedSections ?? []
  const marks = session?.marks ?? []
  function handleRetry() {
    void revalidate()
  }

  const sections =
    content?.status === 'ready' && content.data.length > 0
      ? content.data
      : undefined
  const currentSection = sections?.find(item => sectionId(item) === section)
  const currentSectionKey =
    reviewing || concluding ? undefined : currentSection?.key
  const sectionPicker = useRef<HTMLSelectElement>(null)
  const focusSectionHeading = useCallback(
    (heading: HTMLHeadingElement | null) => {
      // Native select arrow navigation can change the section while the picker retains focus.
      if (document.activeElement !== sectionPicker.current) {
        focusHeading(heading)
      }
    },
    []
  )

  useEffect(() => {
    if (currentSectionKey) {
      onSectionOpened(currentSectionKey)
    }
  }, [currentSectionKey, onSectionOpened])

  useEffect(() => {
    if (entry && content?.status === 'ready') {
      onExaminationOpened(entry.key)
    }
  }, [entry, content, onExaminationOpened])

  if (!confirmedStateOfLifeKey) {
    return <Navigate to={href('/examination')} replace />
  }

  if (catalog?.status === 'ready' && examination && !entry) {
    return <Navigate to={overviewPath()} replace />
  }

  if (content?.status === 'ready' && section && !currentSection) {
    return <Navigate to={overviewPath(entry)} replace />
  }

  function handleReturnFromReflections() {
    if (state?.fromWorkspace === pathname && !state?.fromConclusion) {
      void navigate(-1)
    } else {
      void navigate(pathname, { replace: true })
    }
  }

  function handleSectionChange(event: ChangeEvent<HTMLSelectElement>) {
    void navigate(event.currentTarget.value)
  }

  if (concluding) {
    return (
      <Stack align="center" gap="lg" ta="center">
        <Text c="dimmed">The road ahead</Text>
        <Title ref={focusHeading} tabIndex={-1}>
          Take courage. Trust in His mercy.
        </Title>
        <Text>
          Turn your heart toward God, and entrust yourself to His mercy.
        </Text>
        <Title order={2}>Act of Contrition</Title>
        <Text>
          The approved traditional prayer will appear here. Its exact wording is
          deferred.
        </Text>
        <Text>
          Resolve to amend your life and seek sacramental Confession when
          appropriate. This application does not replace the sacrament.
        </Text>
        <Button component={Link} to={href('/')} mih="3rem" autoContrast>
          Return Home
        </Button>
        <Button
          component={Link}
          to={{ pathname, search: '?review' }}
          state={{ fromWorkspace: pathname, fromConclusion: true }}
          mih="3rem"
          variant="subtle"
        >
          Return to reflections
        </Button>
      </Stack>
    )
  }

  if (reviewing) {
    const groups = marks.reduce<
      Array<{
        item: MarkedReflection['examination']
        sections: Array<{
          key: string
          title: string
          questions: MarkedReflection[]
        }>
      }>
    >((result, mark) => {
      let group = result.find(({ item }) => item.key === mark.examination.key)

      if (!group) {
        group = { item: mark.examination, sections: [] }
        result.push(group)
      }

      let section = group.sections.find(item => item.key === mark.section.key)

      if (!section) {
        section = { ...mark.section, questions: [] }
        group.sections.push(section)
      }

      section.questions.push(mark)

      return result
    }, [])

    return (
      <Stack gap="lg">
        <Title key="reflections" ref={focusHeading} tabIndex={-1}>
          Review Reflections
        </Title>
        {groups.length === 0 && (
          <Text>No questions have been marked for reflection.</Text>
        )}
        {groups.map(({ item, sections }) => (
          <section key={item.key}>
            <Title order={2}>{item.title}</Title>
            {sections.map(group => (
              <section key={group.key}>
                <Title order={3}>{group.title}</Title>
                {group.questions.map(reflection => (
                  <ReflectionQuestion
                    key={reflection.key}
                    question={reflection.question}
                    reflection={reflection}
                    onToggleMark={onToggleMark}
                  />
                ))}
              </section>
            ))}
          </section>
        ))}
        <Group>
          <Button
            component={Link}
            to={{ pathname, search: '?conclusion' }}
            mih="3rem"
            autoContrast
          >
            Conclude Examination
          </Button>
          <Button mih="3rem" autoContrast onClick={handleReturnFromReflections}>
            Return to examination
          </Button>
        </Group>
      </Stack>
    )
  }

  return (
    <Stack gap="lg">
      <Title
        key={currentSection ? 'reader' : (entry?.key ?? 'overview')}
        ref={focusHeading}
        tabIndex={-1}
      >
        {entry?.title ?? 'Your Examination'}
      </Title>
      {!catalog && <Text role="status">Loading examinations…</Text>}
      {catalog?.status === 'error' && (
        <LoadFailure
          message="The examination catalog could not be loaded."
          onRetry={handleRetry}
          retryLabel="Retry"
          retryButtonProps={{ mih: '3rem' }}
        />
      )}
      {catalog?.status === 'ready' &&
        !entry &&
        (catalog.data.length === 0 ? (
          <Text>No examinations are available for this state of life.</Text>
        ) : (
          <ul className={styles.navigationList} aria-label="Examinations">
            {catalog.data.map(item => (
              <NavigationRow
                key={item.key}
                title={item.title}
                description={descriptions[item.resourceType]}
                to={overviewPath(item)}
                visited={
                  session?.visitedExaminations.includes(item.key) ?? false
                }
              />
            ))}
          </ul>
        ))}
      {entry && !content && (
        <Text role="status">Loading examination content…</Text>
      )}
      {content?.status === 'error' && (
        <LoadFailure
          message="The examination content could not be loaded."
          onRetry={handleRetry}
          retryLabel="Retry"
          retryButtonProps={{ mih: '3rem' }}
        />
      )}
      {entry && sections && !currentSection && (
        <ul className={styles.navigationList} aria-label="Sections">
          {sections.map(item => (
            <NavigationRow
              key={item.key}
              title={item.title}
              citation={item.citation}
              to={overviewPath(entry, item)}
              visited={visitedSections.includes(item.key)}
            />
          ))}
        </ul>
      )}
      {entry && sections && currentSection && (
        <>
          <NativeSelect
            label="Section"
            size="md"
            ref={sectionPicker}
            classNames={{ input: styles.sectionPickerInput }}
            miw={0}
            value={overviewPath(entry, currentSection)}
            onChange={handleSectionChange}
            data={sections.map(item => ({
              value: overviewPath(entry, item),
              label: visitedSections.includes(item.key)
                ? `${item.title} (Visited)`
                : item.title
            }))}
          />
          <Group>
            <Button
              component={Link}
              to={overviewPath(entry)}
              mih="3rem"
              variant="subtle"
            >
              All sections
            </Button>
          </Group>
          <Title
            key={currentSection.key}
            ref={focusSectionHeading}
            order={2}
            tabIndex={-1}
          >
            {currentSection.title}
          </Title>
          {currentSection.citation && <Text>{currentSection.citation}</Text>}
          <Questions
            questions={currentSection.questions}
            entry={entry}
            section={currentSection}
            emptyMessage="There are no questions in this section."
          />
        </>
      )}
      {entry && content?.status === 'ready' && content.data.length === 0 && (
        <Text>There are no questions in this examination.</Text>
      )}
      {entry && (
        <ReaderNavigation
          entry={entry}
          sections={sections}
          section={currentSection}
        />
      )}
      <Group gap="sm">
        <Button
          component={Link}
          to={{ pathname, search: '?review' }}
          state={{ fromWorkspace: pathname }}
          mih="3rem"
          variant="subtle"
        >
          Review Reflections
        </Button>
        {!entry && (
          <Button onClick={onChangeStateOfLife} mih="3rem" variant="subtle">
            Change state of life
          </Button>
        )}
        {catalog?.status === 'ready' && catalog.data.length === 0 && (
          <Button component={Link} to={href('/')} mih="3rem" variant="subtle">
            Return Home
          </Button>
        )}
      </Group>
    </Stack>
  )
}

function NavigationRow({
  title,
  description,
  citation,
  to,
  visited
}: {
  title: string
  description?: string
  citation?: string
  to: string
  visited: boolean
}) {
  const descriptionId = useId()

  return (
    <li>
      <Link
        className={styles.navigationRow}
        to={to}
        aria-describedby={description ? descriptionId : undefined}
      >
        <span>
          <span>{title}</span>
          {description && (
            <span
              id={descriptionId}
              className={styles.detail}
              aria-hidden="true"
            >
              {description}
            </span>
          )}
          {citation && (
            <>
              {' '}
              <span className={styles.detail}>{citation}</span>
            </>
          )}
          {visited && (
            <>
              {' '}
              <span className={styles.detail}>Visited</span>
            </>
          )}
        </span>
        <span className={styles.chevron} aria-hidden="true">
          ›
        </span>
      </Link>
    </li>
  )
}

function Questions({
  questions,
  emptyMessage,
  entry,
  section
}: {
  questions: Question[]
  emptyMessage: string
  entry: CatalogEntry
  section: Section
}) {
  const { session, onToggleMark } = useExaminationSession()

  if (questions.length === 0) {
    return <Text>{emptyMessage}</Text>
  }

  return (
    <ul className={styles.questionList} aria-label="Questions">
      {questions.map(question => {
        const reflection: MarkedReflection = {
          key: JSON.stringify([entry.key, question.key]),
          question,
          examination: { key: entry.key, title: entry.title },
          section: { key: section.key, title: section.title }
        }

        return (
          <Text component="li" key={question.key} className={styles.question}>
            {question.text}
            <MarkButton
              reflection={reflection}
              marked={
                session?.marks.some(mark => mark.key === reflection.key) ??
                false
              }
              onToggleMark={onToggleMark}
            />
          </Text>
        )
      })}
    </ul>
  )
}

function MarkButton({
  reflection,
  marked,
  onToggleMark
}: {
  reflection: MarkedReflection
  marked: boolean
  onToggleMark: (reflection: MarkedReflection) => void
}) {
  function handleClick() {
    onToggleMark(reflection)
  }

  return (
    <Button
      variant="subtle"
      aria-label={`Mark for reflection: ${reflection.question.text}`}
      aria-pressed={marked}
      onClick={handleClick}
    >
      {marked ? 'Bookmarked' : 'Mark for reflection'}
    </Button>
  )
}

function ReflectionQuestion({
  question,
  reflection,
  onToggleMark
}: {
  question: Question
  reflection: MarkedReflection
  onToggleMark: (reflection: MarkedReflection) => void
}) {
  function handleClick() {
    onToggleMark(reflection)
  }

  return (
    <div>
      <Text>{question.text}</Text>
      <Button
        variant="subtle"
        aria-label={`Remove from reflections: ${question.text}`}
        onClick={handleClick}
      >
        Remove
      </Button>
    </div>
  )
}

function ReaderNavigation({
  entry,
  sections,
  section
}: {
  entry: CatalogEntry
  sections?: Section[]
  section?: Section
}) {
  const index = sections && section ? sections.indexOf(section) : -1
  const previous = index > 0 ? sections?.[index - 1] : undefined
  const next = index >= 0 ? sections?.[index + 1] : undefined

  return (
    <Group gap="sm" component="nav" aria-label="Examination navigation">
      {previous && (
        <Button
          component={Link}
          to={overviewPath(entry, previous)}
          mih="3rem"
          variant="default"
        >
          Previous
        </Button>
      )}
      {next && (
        <Button
          component={Link}
          to={overviewPath(entry, next)}
          mih="3rem"
          autoContrast
        >
          Next
        </Button>
      )}
      <Button
        component={Link}
        to={overviewPath()}
        mih="3rem"
        autoContrast
        variant={next ? 'subtle' : 'filled'}
      >
        Examination overview
      </Button>
    </Group>
  )
}
