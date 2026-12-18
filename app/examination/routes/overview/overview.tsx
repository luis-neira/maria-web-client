import { Button, Group, Stack } from '@mantine/core'
import type { CatalogEntry } from '@services/examination-catalog'
import { useEffect, useId } from 'react'
import {
  href,
  Link,
  Navigate,
  Outlet,
  type ShouldRevalidateFunctionArgs,
  useLoaderData,
  useLocation,
  useParams,
  useRevalidator
} from 'react-router'
import { clientDependencies } from '../../../client-dependencies'
import { RoleText, RoleTitle } from '../../../typography'
import { LoadFailure } from '../../components/load-failure'
import type { Section } from '../../examination-content'
import { focusHeading } from '../../focus-heading'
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

export const descriptions: Partial<
  Record<CatalogEntry['resourceType'], string>
> = {
  commandments: 'Reflect on the commandments.',
  'church-precepts': 'Reflect on the precepts of the Church.',
  'order-of-penance': 'Reflect on the questions and sayings of the Gospel.',
  'social-teaching-themes': 'Reflect on our responsibilities to others.'
}

function sectionId(section: Section) {
  return section.key.split('/').at(-1)
}

export function overviewPath(entry?: CatalogEntry, section?: Section) {
  if (!entry) {
    return href(examinationWorkspacePath)
  }

  if (!section) {
    return href('/examination/:examination', {
      examination: entry.resourceType
    })
  }

  return href('/examination/:examination/:section', {
    examination: entry.resourceType,
    section: sectionId(section) ?? ''
  })
}

export default function ExaminationOverview() {
  const { examination, section } = useParams()
  const { pathname } = useLocation()
  const {
    confirmedStateOfLifeKey,
    session,
    onSectionOpened,
    onToggleMark,
    onExaminationOpened
  } = useExaminationSession()
  const { catalog, entry, content } = useLoaderData<typeof clientLoader>()
  const { revalidate } = useRevalidator()
  const visitedSections = session?.visitedSections ?? []
  function handleRetry() {
    void revalidate()
  }

  const sections =
    content?.status === 'ready' && content.data.length > 0
      ? content.data
      : undefined
  const currentSection = sections?.find(item => sectionId(item) === section)
  const currentSectionKey = currentSection?.key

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
    return <Navigate to={href('/state-of-life')} replace />
  }

  if (catalog?.status === 'ready' && examination && !entry) {
    return <Navigate to={overviewPath()} replace />
  }

  if (content?.status === 'ready' && section && !currentSection) {
    return <Navigate to={overviewPath(entry)} replace />
  }

  return (
    <Stack gap="lg">
      <RoleTitle
        variant={entry ? 'ceremonial-title' : 'literary-page-heading'}
        key={currentSection ? 'reader' : (entry?.key ?? 'overview')}
        ref={focusHeading}
        tabIndex={-1}
      >
        {entry?.title ?? 'Your Examination'}
      </RoleTitle>
      {!catalog && (
        <RoleText variant="supporting-text" role="status">
          Loading examinations…
        </RoleText>
      )}
      {catalog?.status === 'error' && (
        <LoadFailure
          message="The examination catalog could not be loaded."
          onRetry={handleRetry}
          retryLabel="Retry"
          retryButtonProps={{ mih: '3rem' }}
        />
      )}
      {entry && !content && (
        <RoleText variant="supporting-text" role="status">
          Loading examination content…
        </RoleText>
      )}
      {content?.status === 'error' && (
        <LoadFailure
          message="The examination content could not be loaded."
          onRetry={handleRetry}
          retryLabel="Retry"
          retryButtonProps={{ mih: '3rem' }}
        />
      )}
      <Outlet
        context={{
          catalog: catalog?.status === 'ready' ? catalog.data : undefined,
          entry,
          sections,
          currentSection,
          visitedExaminations: session?.visitedExaminations ?? [],
          visitedSections,
          session,
          onToggleMark
        }}
      />
      {entry && content?.status === 'ready' && content.data.length === 0 && (
        <RoleText variant="supporting-text">
          There are no questions in this examination.
        </RoleText>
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
          to="/examination/reflections"
          state={{ origin: pathname }}
          mih="3rem"
          variant="subtle"
        >
          <RoleText component="span" variant="navigation">
            Review Reflections
          </RoleText>
        </Button>
        {catalog?.status === 'ready' && catalog.data.length === 0 && (
          <Button component={Link} to={href('/')} mih="3rem" variant="subtle">
            <RoleText component="span" variant="navigation">
              Return Home
            </RoleText>
          </Button>
        )}
      </Group>
    </Stack>
  )
}

export function NavigationRow({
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
          <RoleText component="span" variant="primary-menu-choice">
            {title}
          </RoleText>
          {description && (
            <RoleText
              component="span"
              variant="metadata"
              id={descriptionId}
              className={styles.detail}
              aria-hidden="true"
            >
              {description}
            </RoleText>
          )}
          {citation && (
            <>
              {' '}
              <RoleText
                component="span"
                variant="metadata"
                className={styles.detail}
              >
                {citation}
              </RoleText>
            </>
          )}
          {visited && (
            <>
              {' '}
              <RoleText
                component="span"
                variant="metadata"
                className={styles.detail}
              >
                Visited
              </RoleText>
            </>
          )}
        </span>
        <RoleText
          component="span"
          variant="primary-menu-choice"
          className={styles.chevron}
          aria-hidden="true"
        >
          ›
        </RoleText>
      </Link>
    </li>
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
          <RoleText component="span" variant="navigation">
            Previous
          </RoleText>
        </Button>
      )}
      {next && (
        <Button
          component={Link}
          to={overviewPath(entry, next)}
          mih="3rem"
          autoContrast
        >
          <RoleText component="span" variant="navigation">
            Next
          </RoleText>
        </Button>
      )}
      <Button
        component={Link}
        to={overviewPath()}
        mih="3rem"
        autoContrast
        variant={next ? 'subtle' : 'filled'}
      >
        <RoleText component="span" variant="navigation">
          Examination overview
        </RoleText>
      </Button>
    </Group>
  )
}
