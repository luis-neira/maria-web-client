import { Button, Stack, Text, Title } from '@mantine/core'
import { href, Link, Navigate, useLocation } from 'react-router'
import { useExaminationSession } from '../examination-layout'

function focusHeading(heading: HTMLHeadingElement | null) {
  heading?.focus({ preventScroll: true })
}

export default function Conclusion() {
  const { session } = useExaminationSession()
  const { state } = useLocation()

  if (!session) {
    return <Navigate to="/state-of-life" replace />
  }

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
        to="/examination/reflections"
        state={{ origin: state?.origin }}
        mih="3rem"
        variant="subtle"
      >
        Return to reflections
      </Button>
    </Stack>
  )
}
