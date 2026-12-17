import { MantineProvider } from '@mantine/core'
import { fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import App from './root'

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('appearance controls', () => {
  it('lets a reader change appearance without leaving the page', async () => {
    const consoleError = vi.spyOn(console, 'error')
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      })
    )
    const router = createMemoryRouter(
      [
        {
          path: '/commandments',
          element: <App />,
          children: [{ index: true, element: <h1>Commandments</h1> }]
        }
      ],
      { initialEntries: ['/commandments'] }
    )
    render(
      <MantineProvider defaultColorScheme="light">
        <RouterProvider router={router} />
      </MantineProvider>
    )
    fireEvent.click(
      screen.getByRole('button', { name: 'Switch to dark theme' })
    )
    expect(
      screen.getByRole('button', { name: 'Switch to light theme' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Commandments' })
    ).toBeInTheDocument()
    expect(consoleError).not.toHaveBeenCalledWith(
      expect.stringContaining(
        'Encountered a script tag while rendering React component'
      )
    )
  })
})
