import { Button, Group, NativeSelect } from '@mantine/core'
import type { CatalogEntry } from '@services/examination-catalog'
import { type ChangeEvent, useCallback, useRef } from 'react'
import { Link, useNavigate, useOutletContext } from 'react-router'
import { theme } from '../../../theme'
import { RoleText, RoleTitle } from '../../../typography'
import { commandmentIntroductions } from '../../commandment-introductions'
import { Bookmark } from '../../components/bookmark'
import type { Question, Section } from '../../examination-content'
import { focusHeading } from '../../focus-heading'
import type { MarkedReflection } from '../../session/session'
import { overviewPath } from './overview'
import styles from './overview.module.css'
import type { ScreenContext } from './screen-context'

export default function SectionReaderScreen() {
  const {
    entry,
    sections,
    currentSection,
    visitedSections,
    session,
    onToggleMark
  } = useOutletContext<ScreenContext>()

  return entry && sections && currentSection ? (
    <SectionReader
      entry={entry}
      sections={sections}
      currentSection={currentSection}
      visited={visitedSections}
      session={session}
      onToggleMark={onToggleMark}
    />
  ) : null
}

function SectionReader({
  entry,
  sections,
  currentSection,
  visited,
  session,
  onToggleMark
}: {
  entry: CatalogEntry
  sections: Section[]
  currentSection: Section
  visited: string[]
  session: ScreenContext['session']
  onToggleMark: ScreenContext['onToggleMark']
}) {
  const navigate = useNavigate()
  const introduction =
    currentSection.commandmentNumber === undefined
      ? undefined
      : commandmentIntroductions[currentSection.commandmentNumber]
  const sectionPicker = useRef<HTMLSelectElement>(null)
  const focusSectionHeading = useCallback(
    (heading: HTMLHeadingElement | null) => {
      if (document.activeElement !== sectionPicker.current) {
        focusHeading(heading)
      }
    },
    []
  )
  function handleSectionChange(event: ChangeEvent<HTMLSelectElement>) {
    void navigate(event.currentTarget.value)
  }

  return (
    <>
      <NativeSelect
        label="Section"
        size="md"
        ref={sectionPicker}
        classNames={{ input: styles.sectionPickerInput }}
        styles={{
          input: theme.other?.typography.navigation,
          label: theme.other?.typography.navigation
        }}
        miw={0}
        value={overviewPath(entry, currentSection)}
        onChange={handleSectionChange}
        data={sections.map(item => ({
          value: overviewPath(entry, item),
          label: visited.includes(item.key)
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
          <RoleText component="span" variant="navigation">
            All sections
          </RoleText>
        </Button>
      </Group>
      {introduction && (
        <RoleText variant="context-label" c="dimmed">
          {introduction.title}
        </RoleText>
      )}
      <RoleTitle
        variant="chapter-heading"
        key={currentSection.key}
        ref={focusSectionHeading}
        order={2}
        tabIndex={-1}
      >
        {currentSection.title}
      </RoleTitle>
      {introduction && (
        <RoleText variant="sage-guidance">{introduction.text}</RoleText>
      )}
      {currentSection.citation && (
        <RoleText variant="metadata">{currentSection.citation}</RoleText>
      )}
      <Questions
        questions={currentSection.questions}
        entry={entry}
        section={currentSection}
        session={session}
        onToggleMark={onToggleMark}
        emptyMessage="There are no questions in this section."
      />
    </>
  )
}

function Questions({
  questions,
  emptyMessage,
  entry,
  section,
  session,
  onToggleMark
}: {
  questions: Question[]
  emptyMessage: string
  entry: CatalogEntry
  section: Section
  session: ScreenContext['session']
  onToggleMark: ScreenContext['onToggleMark']
}) {
  if (questions.length === 0) {
    return <RoleText variant="supporting-text">{emptyMessage}</RoleText>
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
          <li key={question.key} className={styles.question}>
            <RoleText variant="examination-question">{question.text}</RoleText>
            <MarkButton
              reflection={reflection}
              marked={
                session?.marks.some(mark => mark.key === reflection.key) ??
                false
              }
              onToggleMark={onToggleMark}
            />
          </li>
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
    <button
      type="button"
      className={styles.markButton}
      aria-label={`Mark for reflection: ${reflection.question.text}`}
      aria-pressed={marked}
      onClick={handleClick}
    >
      <Bookmark marked={marked} className={styles.bookmark} />
    </button>
  )
}
