import { Button, Group, Stack, Text, Title } from '@mantine/core'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import type { Question } from '../../examination-content'
import type { MarkedReflection } from '../../session/session'
import { useExaminationSession } from '../examination-layout'

function focusHeading(heading: HTMLHeadingElement | null) {
  heading?.focus({ preventScroll: true })
}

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
          to="/examination/conclusion"
          state={{ origin }}
          mih="3rem"
          autoContrast
        >
          Conclude Examination
        </Button>
        <Button
          mih="3rem"
          autoContrast
          onClick={() => void navigate(origin ?? '/examination')}
        >
          Return to examination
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
