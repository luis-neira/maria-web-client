import { Button, Stack } from '@mantine/core'
import { href, Link, Navigate, useLocation } from 'react-router'
import { RoleText, RoleTitle } from '../../../typography'
import { focusHeading } from '../../focus-heading'
import { useExaminationSession } from '../examination-layout'

export default function Conclusion() {
  const { session } = useExaminationSession()
  const { state } = useLocation()

  if (!session) {
    return <Navigate to="/state-of-life" replace />
  }

  return (
    <Stack align="center" gap="lg" ta="center">
      <RoleText variant="eyebrow-label" c="dimmed">
        The road ahead
      </RoleText>
      <RoleTitle
        variant="literary-page-heading"
        ref={focusHeading}
        tabIndex={-1}
      >
        Take courage. Trust in His mercy.
      </RoleTitle>
      <RoleText variant="supporting-text">
        Turn your heart toward God, and entrust yourself to His mercy.
      </RoleText>
      <RoleTitle variant="chapter-heading" order={2}>
        Act of Contrition
      </RoleTitle>
      <RoleText variant="prayer">
        The approved traditional prayer will appear here. Its exact wording is
        deferred.
      </RoleText>
      <RoleText variant="supporting-text">
        Resolve to amend your life and seek sacramental Confession when
        appropriate. This application does not replace the sacrament.
      </RoleText>
      <Button component={Link} to={href('/')} mih="3rem" autoContrast>
        <RoleText component="span" variant="navigation">
          Return Home
        </RoleText>
      </Button>
      <Button
        component={Link}
        to="/examination/reflections"
        state={{ origin: state?.origin }}
        mih="3rem"
        variant="subtle"
      >
        <RoleText component="span" variant="navigation">
          Return to reflections
        </RoleText>
      </Button>
    </Stack>
  )
}
