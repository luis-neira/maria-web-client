import '@mantine/core/styles.css'
import '@fontsource-variable/cinzel'
import '@fontsource-variable/eb-garamond'
import '@fontsource-variable/eb-garamond/wght-italic.css'
import '@fontsource-variable/source-sans-3'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/inter'
import './navigation.css'

import {
  Code,
  ColorSchemeScript,
  Container,
  MantineProvider,
  mantineHtmlProps,
  Text,
  useComputedColorScheme,
  useMantineColorScheme
} from '@mantine/core'
import { ViewTransition } from 'react'
import {
  href,
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useNavigation
} from 'react-router'
import type { Route } from './+types/root'
import appearanceStyles from './appearance.module.css'
import { clientDependencies } from './client-dependencies'
import { ExaminationSessionProvider } from './examination-session-context'
import navigationStyles from './navigation.module.css'
import { cssVariablesResolver, theme } from './theme'
import { RoleText, RoleTitle } from './typography'

export function meta() {
  return [{ title: 'Commandments' }]
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const isReader = pathname === '/examination' || (pathname.startsWith('/examination/') && pathname !== '/examination/reflections')
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <ColorSchemeScript defaultColorScheme="auto" />
        <Meta />
        <Links />
      </head>
      <body>
        <MantineProvider
          defaultColorScheme="auto"
          theme={theme}
          cssVariablesResolver={cssVariablesResolver}
        >
          <Container
            component="main"
            size={isReader ? '44rem' : '40rem'}
            className={appearanceStyles.shell}
            pb="xl"
            style={{ overflowWrap: 'anywhere' }}
          >
            {children}
          </Container>
        </MantineProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return (
    <ExaminationSessionProvider session={clientDependencies.examinationSession}>
      <AppShell />
    </ExaminationSessionProvider>
  )
}

export function AppShell() {
  const { state } = useNavigation()
  const { pathname } = useLocation()

  return (
    <>
      {!(import.meta.env.DEV && pathname === '/design-playground') && (
        <AppearanceControl />
      )}
      {state === 'loading' && <LoadingPage pending />}
      <ViewTransition>
        <Outlet />
      </ViewTransition>
    </>
  )
}

export function HydrateFallback() {
  return (
    <>
      <AppearanceControl />
      <LoadingPage />
    </>
  )
}

export function AppearanceControl() {
  const { pathname } = useLocation()
  const scheme = useComputedColorScheme('light')
  const { setColorScheme } = useMantineColorScheme()

  function handleToggle() {
    setColorScheme(scheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <>
      {pathname !== '/' && (
        <RoleText component="span" variant="metadata" className={appearanceStyles.brand}>
          Examination of Conscience
        </RoleText>
      )}
      <div className={appearanceStyles.controls}>
        <button
          type="button"
          className={appearanceStyles.control}
          aria-label={
            scheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
          }
          onClick={handleToggle}
        >
          <RoleText component="span" variant="navigation" aria-hidden="true">{scheme === 'dark' ? '☀' : '☾'}</RoleText>
        </button>
        {pathname !== '/' && (
          <Link
            to={href('/')}
            className={appearanceStyles.control}
            aria-label="Close examination and return home"
          >
            <RoleText component="span" variant="navigation" aria-hidden="true">×</RoleText>
          </Link>
        )}
      </div>
    </>
  )
}

function LoadingPage({ pending = false }: { pending?: boolean }) {
  return (
    <Text
      component="p"
      role="status"
      className={pending ? navigationStyles.navigationStatus : undefined}
      pos={pending ? 'fixed' : 'sticky'}
      top={pending ? undefined : 0}
      bg="var(--mantine-color-body)"
      mb={pending ? undefined : 'md'}
    >
      Loading…
    </Text>
  )
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = 'Oops!'
  let details = 'An unexpected error occurred.'
  let stack: string | undefined

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? '404' : 'Error'
    details =
      error.status === 404
        ? 'The requested page could not be found.'
        : error.statusText || details
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message
    stack = error.stack
  }

  return (
    <>
      <RoleTitle order={1} variant="literary-page-heading" mb="md">{message}</RoleTitle>
      <RoleText variant="supporting-text">{details}</RoleText>
      {stack && (
        <Code block mt="md" p="md">
          {stack}
        </Code>
      )}
    </>
  )
}
