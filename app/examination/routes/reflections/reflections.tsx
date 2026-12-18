import { Button, Group, Stack } from '@mantine/core'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { RoleText, RoleTitle } from '../../../typography'
import type { Question } from '../../examination-content'
import { focusHeading } from '../../focus-heading'
import type { MarkedReflection } from '../../session/session'
import { useExaminationSession } from '../examination-layout'

export default function Reflections() {
  const { session, onToggleMark } = useExaminationSession()
  const { state } = useLocation()
  const navigate = useNavigate()

  if (!session) {
    return <Navigate to="/state-of-life" replace />
  }

  const marks = session.marks
  const origin =
    typeof state?.origin === 'string' &&
    state.origin.startsWith('/examination') &&
    !['/examination/reflections', '/examination/conclusion'].includes(
      state.origin
    )
      ? state.origin
      : undefined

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
      <RoleTitle
        variant="literary-page-heading"
        key="reflections"
        ref={focusHeading}
        tabIndex={-1}
      >
        Review Reflections
      </RoleTitle>
      {groups.length === 0 && (
        <RoleText variant="supporting-text">
          No questions have been marked for reflection.
        </RoleText>
      )}
      {groups.map(({ item, sections }) => (
        <section key={item.key}>
          <RoleTitle variant="chapter-heading" order={2}>
            {item.title}
          </RoleTitle>
          {sections.map(group => (
            <section key={group.key}>
              <RoleTitle variant="subordinate-section-heading" order={3}>
                {group.title}
              </RoleTitle>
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
          to="/examination/conclusion"
          state={{ origin }}
          mih="3rem"
          autoContrast
        >
          <RoleText component="span" variant="navigation">
            Conclude Examination
          </RoleText>
        </Button>
        <Button
          mih="3rem"
          autoContrast
          onClick={() => void navigate(origin ?? '/examination')}
        >
          <RoleText component="span" variant="navigation">
            Return to examination
          </RoleText>
        </Button>
      </Group>
    </Stack>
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
      <RoleText variant="examination-question">{question.text}</RoleText>
      <Button
        variant="subtle"
        aria-label={`Remove from reflections: ${question.text}`}
        onClick={handleClick}
      >
        <RoleText component="span" variant="navigation">
          Remove
        </RoleText>
      </Button>
    </div>
  )
}
