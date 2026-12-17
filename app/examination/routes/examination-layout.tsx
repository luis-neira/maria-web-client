import { Button, Group, Modal, Text } from '@mantine/core'
import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import {
  href,
  Outlet,
  type ShouldRevalidateFunctionArgs,
  useBlocker,
  useLocation,
  useNavigate,
  useOutletContext
} from 'react-router'
import { clientDependencies } from '../../client-dependencies'
import { useExaminationSessionStore } from '../../examination-session-context'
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
    return nextUrl.pathname === href('/examination') && defaultShouldRevalidate
  }

  return defaultShouldRevalidate
}

type Context = {
  session: Session | undefined
  confirmedStateOfLifeKey: string | undefined
  onToggleMark: (reflection: MarkedReflection) => void
  onSectionOpened: (key: string) => void
  onExaminationOpened: (key: string) => void
  onChangeStateOfLife: () => void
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
  const location = useLocation()
  const navigate = useNavigate()

  const [replacementFrom, setReplacementFrom] = useState<string>()
  const [pendingAction, setPendingAction] = useState<
    { type: 'replacement' } | { type: 'selection'; change: () => void }
  >()

  const blocker = useBlocker(
    ({ nextLocation }) =>
      Boolean(session?.marks.length) && nextLocation.pathname === href('/')
  )

  const replacementCommitted =
    location.pathname === href('/examination') &&
    replacementFrom !== undefined &&
    location.state?.replacementFrom === replacementFrom

  useEffect(() => {
    if (replacementCommitted) {
      examinationSession.clear()
      setReplacementFrom(undefined)
    }
  }, [replacementCommitted, examinationSession])

  const startReplacement = useCallback(() => {
    setPendingAction(undefined)
    setReplacementFrom(location.key)
    void navigate(href('/examination'), {
      state: { replacementFrom: location.key }
    })
  }, [location.key, navigate])

  const handleChangeStateOfLife = useCallback(() => {
    if (session?.marks.length) {
      setPendingAction({ type: 'replacement' })
    } else {
      startReplacement()
    }
  }, [session?.marks.length, startReplacement])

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
    } else {
      startReplacement()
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
            session: replacementCommitted ? undefined : session,
            confirmedStateOfLifeKey: replacementCommitted
              ? undefined
              : session?.confirmedStateOfLifeKey,
            onToggleMark: examinationSession.toggleMark,
            onSectionOpened: examinationSession.visitSection,
            onExaminationOpened: examinationSession.visitExamination,
            onChangeStateOfLife: handleChangeStateOfLife,
            onSelectionCleared: handleSelectionCleared,
            onSelectionConfirmed: examinationSession.confirmSelection
          } satisfies Context
        }
      />
      <Modal
        opened={Boolean(pendingAction) || blocker.state === 'blocked'}
        onClose={handleCancel}
        title="Discard marked reflections?"
        closeButtonProps={{ 'aria-label': 'Close dialog' }}
        centered
      >
        <Text>Your marked reflections will be lost.</Text>
        <Group mt="md">
          <Button variant="default" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleDiscard}>Discard reflections</Button>
        </Group>
      </Modal>
    </>
  )
}
