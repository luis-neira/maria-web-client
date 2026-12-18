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
    expect(
      screen.getByRole('heading', { name: 'Approved typography foundation' })
    ).toBeVisible()
    expect(screen.getByText('Ceremonial title')).toBeVisible()
    expect(screen.getByText('Chapter heading')).toBeVisible()
    for (const role of [
      'Literary page heading',
      'Subordinate section heading',
      'Sage guidance',
      'Primary menu choice',
      'Latin greeting',
      'Prayer',
      'Examination question',
      'Navigation',
      'Supporting text',
      'Context label',
      'Eyebrow label',
      'Progress indicator',
      'Metadata'
    ]) {
      expect(screen.getByText(role, { exact: true })).toBeVisible()
    }

    await user.click(screen.getByRole('tab', { name: 'Patterns' }))
    expect(
      screen.getByRole('heading', { name: 'Traditional Book Chapter' })
    ).toBeVisible()
    await user.click(screen.getByRole('tab', { name: 'Experiments' }))
    expect(
      screen.getByRole('heading', { name: 'Journey typography experiments' })
    ).toBeVisible()
    const family = screen.getByLabelText('Font family')
    expect(family).toHaveValue('EB Garamond Variable')
    expect(screen.getByLabelText('Weight')).toHaveValue('500')
    const size = screen.getByLabelText('Font size (rem)')
    await user.clear(size)
    await user.type(size, '2')
    await user.click(screen.getByRole('button', { name: 'Reset controls' }))
    expect(size).toHaveValue('1.25')
    await user.selectOptions(family, 'Cinzel Variable')
    expect(
      screen.queryByRole('option', { name: 'Italic' })
    ).not.toBeInTheDocument()
    expect(screen.getByLabelText('Preview viewport width')).toHaveValue('390')
    await user.selectOptions(
      screen.getByLabelText('Preview viewport width'),
      '1440'
    )
    expect(screen.getByTitle('Literary hierarchy preview')).toHaveAttribute(
      'width',
      '1440'
    )
    vi.unstubAllGlobals()
  })
})
