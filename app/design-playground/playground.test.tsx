import { MantineProvider } from '@mantine/core'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { theme } from '../theme'
import Playground from './playground'

describe('Design playground', () => {
  it('navigates between foundations and the proposal areas', async () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      })
    )
    const user = userEvent.setup()
    render(
      <MantineProvider theme={theme} forceColorScheme="light">
        <MemoryRouter>
          <Playground />
        </MemoryRouter>
      </MantineProvider>
    )
    expect(screen.getByRole('heading', { name: 'Color palette' })).toBeVisible()
    await user.click(screen.getByRole('tab', { name: 'Experiments' }))
    expect(
      screen.getByText(/proposals, not approved design decisions/i)
    ).toBeVisible()
    expect(
      screen.getByRole('heading', { name: 'Typography experiments' })
    ).toBeVisible()
    const size = screen.getByLabelText('Font size (rem)')
    await user.clear(size)
    await user.type(size, '2')
    expect(size).toHaveValue('2')
    await user.click(screen.getByRole('button', { name: 'Reset controls' }))
    expect(size).toHaveValue('1.125')
    await user.click(screen.getByRole('tab', { name: 'Foundations' }))
    expect(screen.getByRole('heading', { name: 'Typography' })).toBeVisible()
    vi.unstubAllGlobals()
  })
})
