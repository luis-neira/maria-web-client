import { Button, Group, Modal } from '@mantine/core'
import { useCallback, useState, useSyncExternalStore } from 'react'
import {
  href,
  Outlet,
  type ShouldRevalidateFunctionArgs,
  useBlocker,
  useOutletContext
} from 'react-router'
import { clientDependencies } from '../../client-dependencies'
import { useExaminationSessionStore } from '../../examination-session-context'
import { RoleText } from '../../typography'
import type { MarkedReflection, Session } from '../session/session'
import { createExaminationLayoutLoader } from './examination-layout-loader'

export const clientLoader = createExaminationLayoutLoader(clientDependencies)

export function shouldRevalidate({
  currentUrl,
  nextUrl,
  defaultShouldRevalidate
}: ShouldRevalidateFunctionArgs) {
  if (
    currentUrl.pathname !== nextUrl.pathname ||
    currentUrl.search !== nextUrl.search
  ) {
    return (
      nextUrl.pathname === href('/state-of-life') && defaultShouldRevalidate
    )
  }

  return defaultShouldRevalidate
}

type Context = {
  session: Session | undefined
  confirmedStateOfLifeKey: string | undefined
  onToggleMark: (reflection: MarkedReflection) => void
  onSectionOpened: (key: string) => void
  onExaminationOpened: (key: string) => void
  onSelectionCleared: (change: () => void) => void
  onSelectionConfirmed: (key: string) => void
}

export function useExaminationSession() {
  return useOutletContext<Context>()
}

export default function ExaminationLayout() {
  const examinationSession = useExaminationSessionStore()
  const session = useSyncExternalStore(
    examinationSession.subscribe,
    examinationSession.getSnapshot,
    examinationSession.getSnapshot
  )
  const [pendingAction, setPendingAction] = useState<{
    type: 'selection'
    change: () => void
  }>()

  const blocker = useBlocker(
    ({ nextLocation }) =>
      Boolean(session?.marks.length) && nextLocation.pathname === href('/')
  )

  function handleCancel() {
    setPendingAction(undefined)

    if (blocker.state === 'blocked') {
      blocker.reset()
    }
  }

  function handleDiscard() {
    if (blocker.state === 'blocked') {
      blocker.proceed()
    } else if (pendingAction?.type === 'selection') {
      examinationSession.clear()
      pendingAction.change()
      setPendingAction(undefined)
    }
  }

  const handleSelectionCleared = useCallback(
    (change: () => void) => {
      if (session?.marks.length) {
        setPendingAction({ type: 'selection', change })
      } else {
        examinationSession.clear()
        change()
      }
    },
    [session?.marks.length, examinationSession]
  )

  return (
    <>
      <Outlet
        context={
          {
            session,
            confirmedStateOfLifeKey: session?.confirmedStateOfLifeKey,
            onToggleMark: examinationSession.toggleMark,
            onSectionOpened: examinationSession.visitSection,
            onExaminationOpened: examinationSession.visitExamination,
            onSelectionCleared: handleSelectionCleared,
            onSelectionConfirmed: examinationSession.confirmSelection
          } satisfies Context
        }
      />
      <Modal
        opened={Boolean(pendingAction) || blocker.state === 'blocked'}
        onClose={handleCancel}
        title={
          <RoleText component="span" variant="supporting-text">
            Discard marked reflections?
          </RoleText>
        }
        closeButtonProps={{ 'aria-label': 'Close dialog' }}
        centered
      >
        <RoleText variant="supporting-text">
          Your marked reflections will be lost.
        </RoleText>
        <Group mt="md">
          <Button variant="default" onClick={handleCancel}>
            <RoleText component="span" variant="navigation">
              Cancel
            </RoleText>
          </Button>
          <Button onClick={handleDiscard}>
            <RoleText component="span" variant="navigation">
              Discard reflections
            </RoleText>
          </Button>
        </Group>
      </Modal>
    </>
  )
}
