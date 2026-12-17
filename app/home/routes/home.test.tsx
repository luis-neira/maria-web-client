import { MantineProvider } from '@mantine/core'
import { fireEvent, render, screen } from '@testing-library/react'
import {
  createBrowserRouter,
  createMemoryRouter,
  RouterProvider
} from 'react-router'
import { createExaminationSession } from '../../examination/session/redux-session'
import { ExaminationSessionProvider } from '../../examination-session-context'
import Home from './home'

beforeEach(() => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    })
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Home', () => {
  it('navigates without a view transition when the browser does not support it', async () => {
    const warn = vi.spyOn(console, 'warn')
    window.history.replaceState(null, '', '/')
    const router = createBrowserRouter([
      { path: '/', element: <Home /> },
      { path: '/state-of-life', element: <h1>Choose your state of life</h1> }
    ])
    render(
      <MantineProvider forceColorScheme="light">
        <ExaminationSessionProvider session={createExaminationSession()}>
          <RouterProvider router={router} />
        </ExaminationSessionProvider>
      </MantineProvider>
    )
    fireEvent.click(screen.getByRole('link', { name: 'Begin Examination' }))
    expect(
      await screen.findByRole('heading', { name: 'Choose your state of life' })
    ).toBeVisible()
    expect(warn).not.toHaveBeenCalledWith(
      expect.stringContaining('viewTransition')
    )
    warn.mockRestore()
    router.dispose()
  })
  it('preserves the Home welcome and offers a single examination entry', async () => {
    const router = createMemoryRouter([
      { path: '/', element: <Home /> },
      { path: '/state-of-life', element: <h1>Choose your state of life</h1> }
    ])
    render(
      <MantineProvider forceColorScheme="light">
        <ExaminationSessionProvider session={createExaminationSession()}>
          <RouterProvider router={router} />
        </ExaminationSessionProvider>
      </MantineProvider>
    )

    expect(screen.getByText('Pax vobiscum')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Examination of Conscience' })
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Of all the journeys you may undertake, none is greater than the journey toward God.'
      )
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'A Catholic guide to examining your conscience in the light of the faith.'
      )
    ).toBeInTheDocument()
    expect(screen.getAllByRole('link')).toHaveLength(1)
    fireEvent.click(screen.getByRole('link', { name: 'Begin Examination' }))
    expect(
      await screen.findByRole('heading', { name: 'Choose your state of life' })
    ).toBeInTheDocument()
  })
})
