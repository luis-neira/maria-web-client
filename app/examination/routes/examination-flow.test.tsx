import { MantineProvider } from '@mantine/core'
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axios from 'axios'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { createClientDependencies } from '../../client-dependencies'
import { ExaminationSessionProvider } from '../../examination-session-context'
import Home from '../../home/routes/home'
import { createAxiosClient } from '../../http/axios-client'
import { AppShell } from '../../root'
import Conclusion from './conclusion/conclusion'
import ExaminationLayout, {
  clientLoader,
  shouldRevalidate
} from './examination-layout'
import { createExaminationLayoutLoader } from './examination-layout-loader'
import ExaminationListScreen from './overview/examination-list'
import ExaminationOverview, {
  shouldRevalidate as workspaceShouldRevalidate
} from './overview/overview'
import { createOverviewLoader } from './overview/overview-loader'
import SectionListScreen from './overview/section-list'
import SectionReaderScreen from './overview/section-reader'
import SpiritualPreparation from './preparation/preparation'
import Reflections from './reflections/reflections'
import { examinationRouteId, examinationWorkspaceRouteId } from './route-ids'
import SelectStateOfLife from './select/select'

const categoryPath = '/api/state-of-life-categories'
const statesPath = '/api/states-of-life'

// Public Maria API response fixtures.
const categories = [
  { key: 'clerical-state', title: 'Clerical state' },
  { key: 'lay-state', title: 'Lay state' },
  { key: 'consecrated-life', title: 'Consecrated life' }
]
const states = [
  { key: 'married', stateOfLifeCategoryKey: 'lay-state', title: 'Married' },
  { key: 'priest', stateOfLifeCategoryKey: 'clerical-state', title: 'Priest' },
  { key: 'single', stateOfLifeCategoryKey: 'lay-state', title: 'Single' }
]

const generalExaminations = [
  {
    resourceType: 'commandments',
    title: 'Ten Commandments',
    path: '/api/commandments'
  },
  {
    resourceType: 'church-precepts',
    title: 'Church precepts',
    path: '/api/church-precepts'
  },
  {
    resourceType: 'order-of-penance',
    title: 'Order of Penance',
    path: '/api/order-of-penance'
  },
  {
    resourceType: 'social-teaching-themes',
    title: 'Catholic Social Teaching',
    path: '/api/social-teaching-themes'
  }
]

const catalogRoot = '/api/states-of-life'
const stateOfLifeExamination = {
  resourceType: 'state-of-life-examination',
  title: 'An Examination for Married Persons',
  path: `${catalogRoot}/married/examination`
}

function publicCatalogResponse(url: string) {
  switch (url) {
    case categoryPath:
      return { data: categories }
    case statesPath:
      return { data: states }
    case `${catalogRoot}/priest/examination-catalog`:
      return { data: generalExaminations }
    case `${catalogRoot}/married/examination-catalog`:
      return { data: [...generalExaminations, stateOfLifeExamination] }
    case '/api/commandments':
      return {
        data: [
          { number: 1, text: 'First commandment' },
          { number: 2, text: 'Second commandment' },
          { number: 3, text: 'Third commandment' }
        ]
      }
    case '/api/commandments/1/questions':
      return { data: [{ id: 1, text: 'First question' }] }
    case '/api/commandments/2/questions':
      return { data: [] }
    case '/api/commandments/3/questions':
      return { data: [{ id: 1, text: 'Third question' }] }
    case '/api/church-precepts':
      return { data: [] }
    case '/api/order-of-penance':
      return {
        data: null,
        links: [
          {
            rel: 'prep-questions',
            href: '/api/order-of-penance/prep-questions',
            action: 'GET'
          },
          {
            rel: 'gospel-sayings',
            href: '/api/order-of-penance/gospel-sayings',
            action: 'GET'
          }
        ]
      }
    case '/api/order-of-penance/prep-questions':
      return { data: [{ id: 1, text: 'Preparation question' }] }
    case '/api/order-of-penance/gospel-sayings':
      return { data: [{ id: 1, text: 'Gospel saying', citation: 'Jn 1:1' }] }
    case '/api/order-of-penance/gospel-sayings/1/questions':
      return { data: [{ id: 1, text: 'Gospel question' }] }
    case stateOfLifeExamination.path:
      return {
        data: {
          id: 7,
          title: stateOfLifeExamination.title,
          stateOfLifeKey: 'married'
        }
      }
    case `${stateOfLifeExamination.path}/duties`:
      return { data: [{ id: 9, title: 'Duties to God' }] }
    case `${stateOfLifeExamination.path}/duties/9/questions`:
      return { data: [{ id: 1, text: 'Duty question' }] }
    default:
      throw new Error(`Unexpected Maria API request: ${url}`)
  }
}

function Loading() {
  return <p role="status">Loading…</p>
}

function renderExamination(initialUrl = '/') {
  const clientDependencies = createClientDependencies(
    createAxiosClient('http://localhost:3000')
  )
  const user = userEvent.setup()
  const router = createMemoryRouter(
    [
      {
        element: (
          <ExaminationSessionProvider
            session={clientDependencies.examinationSession}
          >
            <AppShell />
          </ExaminationSessionProvider>
        ),
        // biome-ignore-start lint/style/useNamingConvention: React Router variables
        children: [
          { path: '/', Component: Home },
          {
            id: examinationRouteId,
            Component: ExaminationLayout,
            loader: createExaminationLayoutLoader(clientDependencies),
            shouldRevalidate,
            HydrateFallback: Loading,
            children: [
              { path: '/state-of-life', Component: SelectStateOfLife },
              { path: '/preparation', Component: SpiritualPreparation },
              { path: '/examination/reflections', Component: Reflections },
              { path: '/examination/conclusion', Component: Conclusion },
              {
                id: examinationWorkspaceRouteId,
                path: 'examination',
                Component: ExaminationOverview,
                loader: createOverviewLoader(clientDependencies),
                shouldRevalidate: workspaceShouldRevalidate,
                children: [
                  { index: true, Component: ExaminationListScreen },
                  { path: ':examination', Component: SectionListScreen },
                  {
                    path: ':examination/:section',
                    Component: SectionReaderScreen
                  }
                ]
              }
            ]
          }
        ]
        // biome-ignore-end lint/style/useNamingConvention: React Router variables
      }
    ],
    { initialEntries: [initialUrl] }
  )

  render(
    <MantineProvider forceColorScheme="light">
      <RouterProvider router={router} />
    </MantineProvider>
  )

  return { router, user }
}

async function chooseOption(
  user: ReturnType<typeof userEvent.setup>,
  group: string,
  option: string
) {
  const radio = within(screen.getByRole('group', { name: group })).getByRole(
    'radio',
    { name: option }
  )
  await user.click(radio)

  return radio
}

async function openOverview(
  user: ReturnType<typeof userEvent.setup>,
  category = 'Clerical state',
  stateOfLife = 'Priest'
) {
  await screen.findByRole('radio', { name: category })
  await chooseOption(user, 'Category', category)
  await chooseOption(user, 'State of life', stateOfLife)
  await user.click(screen.getByRole('button', { name: 'Continue' }))
  await user.click(
    await screen.findByRole('link', { name: 'Continue to the examination' })
  )
}

const mariaResponse =
  vi.fn<(path: string, signal: AbortSignal) => Promise<unknown>>()

beforeEach(() => {
  mariaResponse.mockReset()
  mariaResponse.mockImplementation(async path => publicCatalogResponse(path))
  vi.spyOn(axios, 'get').mockImplementation(async (url, options) => {
    const { pathname, search, hash } = new URL(url)
    const payload = await mariaResponse(
      pathname + search + hash,
      options?.signal as AbortSignal
    )

    return { status: 200, data: JSON.stringify(payload) }
  })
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
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('examination flow', () => {
  describe('selecting a state of life', () => {
    it('allows an API choice without prototype copy', async () => {
      mariaResponse.mockImplementation(async path => {
        if (path === statesPath) {
          return {
            data: [
              ...states,
              {
                key: 'new-choice',
                stateOfLifeCategoryKey: 'lay-state',
                title: 'New choice'
              }
            ]
          }
        }

        return publicCatalogResponse(path)
      })
      const { user } = renderExamination('/state-of-life')
      await screen.findByRole('radio', { name: 'Lay state' })
      await chooseOption(user, 'Category', 'Lay state')
      const choice = await chooseOption(user, 'State of life', 'New choice')
      expect(choice).toBeChecked()
      expect(choice).not.toHaveAccessibleDescription()
      expect(screen.getByText('Your journey awaits.')).toBeVisible()
      expect(screen.getByRole('button', { name: 'Continue' })).toBeEnabled()
      await user.click(screen.getByRole('button', { name: 'Continue' }))
      const recognition = await screen.findByRole('region', {
        name: 'Your state of life'
      })
      expect(recognition).toHaveTextContent(/^Your state of lifeNew choice$/)
      expect(
        await screen.findByText(/Come, Holy Ghost, fill the hearts/)
      ).toBeVisible()
    })
    it('reveals descriptions on focus without selecting and recognizes a keyboard selection', async () => {
      const { user } = renderExamination('/state-of-life')
      const lay = await screen.findByRole('radio', { name: 'Lay state' })
      lay.focus()
      expect(lay).not.toBeChecked()
      expect(lay).toHaveAccessibleDescription(
        'To seek holiness amid the ordinary circumstances of the world.'
      )
      expect(
        screen.getByText(
          'To seek holiness amid the ordinary circumstances of the world.'
        )
      ).toBeVisible()
      await user.keyboard('{Enter}')
      expect(lay).toBeChecked()
      const married = screen.getByRole('radio', { name: 'Married' })
      married.focus()
      expect(married).not.toBeChecked()
      await user.keyboard(' ')
      expect(married).toBeChecked()
      expect(screen.getByText('Your journey awaits.')).toBeVisible()
      const single = screen.getByRole('radio', { name: 'Single' })
      await user.keyboard('{ArrowRight}')
      expect(single).toHaveFocus()
      expect(
        screen.getByText(
          'To grow in holiness through faithful love of your spouse and the responsibilities of married life.'
        )
      ).toBeVisible()
      expect(
        screen.getByText(
          'To live faithfully and generously in the circumstances of your present life.'
        )
      ).toBeVisible()
      expect(single).not.toBeChecked()
    })
    it('reveals one category’s choices and clears an incompatible selection', async () => {
      const { user } = renderExamination('/state-of-life')
      await screen.findByRole('radio', { name: 'Lay state' })
      expect(screen.getByText('Examination of Conscience')).toBeVisible()
      expect(
        screen.getByRole('heading', {
          name: 'Every soul walks a different road.'
        })
      ).toBeVisible()
      expect(
        screen.queryByRole('button', { name: 'Continue' })
      ).not.toBeInTheDocument()
      expect(
        screen.queryByRole('group', { name: 'State of life' })
      ).not.toBeInTheDocument()

      await chooseOption(user, 'Category', 'Lay state')
      expect(
        screen.queryByRole('radio', { name: 'Priest' })
      ).not.toBeInTheDocument()
      expect(
        screen.queryByRole('button', { name: 'Continue' })
      ).not.toBeInTheDocument()

      const married = await chooseOption(user, 'State of life', 'Married')
      expect(married).toBeChecked()
      expect(await chooseOption(user, 'State of life', 'Single')).toBeChecked()
      expect(married).not.toBeChecked()
      expect(screen.getByRole('button', { name: 'Continue' })).toBeEnabled()

      await chooseOption(user, 'Category', 'Clerical state')
      expect(screen.getByRole('radio', { name: 'Priest' })).not.toBeChecked()
      expect(
        screen.queryByRole('radio', { name: 'Single' })
      ).not.toBeInTheDocument()
      expect(
        screen.queryByRole('button', { name: 'Continue' })
      ).not.toBeInTheDocument()

      await chooseOption(user, 'Category', 'Lay state')
      expect(screen.getByRole('radio', { name: 'Single' })).not.toBeChecked()

      await chooseOption(user, 'Category', 'Consecrated life')
      expect(
        screen.getByText('No states of life are available in this category.')
      ).toBeVisible()
      expect(
        screen.queryByRole('button', { name: 'Continue' })
      ).not.toBeInTheDocument()
    })
  })

  describe('session and navigation', () => {
    it('offers only reflection controls alongside questions', async () => {
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Ten Commandments' })
      )
      await user.click(
        await screen.findByRole('link', { name: 'First commandment' })
      )

      expect(
        screen.getByRole('heading', { name: 'Ten Commandments' })
      ).toBeVisible()
      expect(
        screen.getByRole('heading', { name: 'First commandment' })
      ).toBeVisible()
      const questions = screen.getByRole('list', { name: 'Questions' })
      expect(within(questions).getAllByRole('button')).toHaveLength(1)
      expect(
        within(questions).getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      ).toBeVisible()
      expect(within(questions).queryByRole('link')).not.toBeInTheDocument()
      expect(
        screen.queryByRole('button', {
          name: /learn more|teach|catechism|explanation/i
        })
      ).not.toBeInTheDocument()
      expect(
        screen.queryByRole('link', {
          name: /learn more|teach|catechism|explanation/i
        })
      ).not.toBeInTheDocument()
    })
    it('shows introductions by Commandment number while retaining traditional titles', async () => {
      mariaResponse.mockImplementation(async path =>
        path === '/api/commandments'
          ? {
              data: [
                { number: 3, text: 'Third commandment' },
                { number: 1, text: 'First commandment' }
              ]
            }
          : publicCatalogResponse(path)
      )
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Ten Commandments' })
      )
      await user.click(
        await screen.findByRole('link', { name: 'Third commandment' })
      )
      expect(screen.getByText('The Lord’s Day')).toBeVisible()
      expect(
        screen.getByText('Consider the time you devote to God.')
      ).toBeVisible()
      expect(
        screen.getByRole('heading', { name: 'Third commandment' })
      ).toHaveFocus()
      await user.click(screen.getByRole('link', { name: 'All sections' }))
      await user.click(screen.getByRole('link', { name: 'First commandment' }))
      expect(screen.getByText('Faith, hope and charity')).toBeVisible()
      expect(
        screen.getByText('Consider the place God holds in your life.')
      ).toBeVisible()
      await user.click(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      )
      await user.click(screen.getByRole('link', { name: 'Review Reflections' }))
      expect(
        screen.getByRole('heading', { name: 'First commandment' })
      ).toBeVisible()
    })

    it('does not show Commandment introductions in another examination', async () => {
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Order of Penance' })
      )
      await user.click(
        await screen.findByRole('link', { name: 'Introductory questions' })
      )
      expect(
        screen.getByRole('heading', { name: 'Introductory questions' })
      ).toBeVisible()
      expect(
        screen.queryByText('Faith, hope and charity')
      ).not.toBeInTheDocument()
      expect(
        screen.queryByText('Consider the place God holds in your life.')
      ).not.toBeInTheDocument()
    })
    it('opens selection when the workspace has no session', async () => {
      renderExamination('/state-of-life')
      expect(
        await screen.findByRole('radio', { name: 'Lay state' })
      ).toBeVisible()
    })
    it('reserves reflections and conclusion from the examination catalog', async () => {
      mariaResponse.mockImplementation(async path => {
        if (path === `${catalogRoot}/priest/examination-catalog`) {
          return {
            data: [
              ...generalExaminations,
              {
                resourceType: 'reflections',
                title: 'Reserved',
                path: '/reserved'
              },
              {
                resourceType: 'conclusion',
                title: 'Also reserved',
                path: '/reserved'
              }
            ]
          }
        }

        return publicCatalogResponse(path)
      })
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      expect(
        await screen.findByRole('link', { name: 'Ten Commandments' })
      ).toBeVisible()
      expect(
        screen.queryByRole('link', { name: 'Reserved' })
      ).not.toBeInTheDocument()
      expect(
        screen.queryByRole('link', { name: 'Also reserved' })
      ).not.toBeInTheDocument()
    })
    it('navigates numeric sections and recovers from invalid paths', async () => {
      const { router, user } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Ten Commandments' })
      )
      expect(router.state.location.pathname).toBe('/examination/commandments')
      await user.click(
        await screen.findByRole('link', { name: 'First commandment' })
      )
      expect(router.state.location.pathname).toBe('/examination/commandments/1')
      await user.click(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      )
      await user.click(screen.getByRole('link', { name: 'All sections' }))
      expect(
        screen.getByRole('link', { name: 'First commandment Visited' })
      ).toBeVisible()
      await act(() => router.navigate('/examination/commandments/invalid'))
      expect(router.state.location.pathname).toBe('/examination/commandments')
      await user.click(
        screen.getByRole('link', { name: 'First commandment Visited' })
      )
      expect(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      ).toHaveAttribute('aria-pressed', 'true')
      await act(() => router.navigate('/examination/invalid'))
      expect(router.state.location.pathname).toBe('/examination')
    })
    it('redirects a section without a session to state-of-life selection', async () => {
      const { router } = renderExamination('/examination/commandments/1')
      expect(
        await screen.findByRole('radio', { name: 'Lay state' })
      ).toBeVisible()
      expect(router.state.location.pathname).toBe('/state-of-life')
    })
    it('keeps the confirmed choice when selection is revisited', async () => {
      const { router, user } = renderExamination('/state-of-life')
      await openOverview(user)
      await act(() => router.navigate('/state-of-life'))
      expect(
        await screen.findByRole('heading', { name: 'Your Examination' })
      ).toBeVisible()
      expect(screen.queryByText('Change state of life')).not.toBeInTheDocument()
      expect(router.state.location.pathname).toBe('/examination')
    })
    it('confirms browser Back to home and retains marks when cancelled', async () => {
      const { router, user } = renderExamination('/')
      await user.click(screen.getByRole('link', { name: 'Begin Examination' }))
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Ten Commandments' })
      )
      await user.click(
        await screen.findByRole('link', { name: 'First commandment' })
      )
      await user.click(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      )
      await act(() => router.navigate(-5))
      await user.click(await screen.findByRole('button', { name: 'Cancel' }))
      expect(
        await screen.findByRole('button', {
          name: 'Mark for reflection: First question'
        })
      ).toHaveAttribute('aria-pressed', 'true')
      await act(() => router.navigate(-5))
      await user.click(
        await screen.findByRole('button', { name: 'Discard reflections' })
      )
      expect(
        await screen.findByRole('link', { name: 'Begin Examination' })
      ).toBeVisible()
    })
    it('refetches a reopened examination but preserves the marked wording', async () => {
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Ten Commandments' })
      )
      await user.click(
        await screen.findByRole('link', { name: 'First commandment' })
      )
      await user.click(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      )
      await user.click(
        screen.getByRole('link', { name: 'Examination overview' })
      )
      mariaResponse.mockImplementation(async path =>
        path === '/api/commandments/1/questions'
          ? { data: [{ id: 1, text: 'Updated question' }] }
          : publicCatalogResponse(path)
      )
      await user.click(
        await screen.findByRole('link', { name: 'Ten Commandments Visited' })
      )
      await user.click(
        await screen.findByRole('link', { name: 'First commandment Visited' })
      )
      expect(await screen.findByText('Updated question')).toBeVisible()
      await user.click(screen.getByRole('link', { name: 'Review Reflections' }))
      expect(screen.getByText('First question')).toBeVisible()
    })
    it('preserves marked reflections until returning home and discards them afterward', async () => {
      const { user, router } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Ten Commandments' })
      )
      await user.click(
        await screen.findByRole('link', { name: 'First commandment' })
      )
      await user.click(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      )
      await user.click(screen.getByRole('link', { name: 'Review Reflections' }))
      expect(router.state.location.pathname).toBe('/examination/reflections')
      await user.click(
        screen.getByRole('link', { name: 'Conclude Examination' })
      )
      await user.click(
        screen.getByRole('link', { name: 'Return to reflections' })
      )
      expect(screen.getByText('First question')).toBeVisible()
      await user.click(
        screen.getByRole('button', { name: 'Return to examination' })
      )
      expect(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      ).toHaveAttribute('aria-pressed', 'true')
      await user.click(screen.getByRole('link', { name: 'Review Reflections' }))
      await user.click(
        screen.getByRole('link', { name: 'Conclude Examination' })
      )
      await user.click(screen.getByRole('link', { name: 'Return Home' }))
      await user.click(
        await screen.findByRole('button', { name: 'Discard reflections' })
      )
      expect(
        await screen.findByRole('link', { name: 'Begin Examination' })
      ).toBeVisible()
      await act(() => router.navigate(-1))
      expect(
        await screen.findByRole('radio', { name: 'Clerical state' })
      ).toBeVisible()
      await openOverview(user)
      await user.click(screen.getByRole('link', { name: 'Review Reflections' }))
      expect(
        screen.getByText('No questions have been marked for reflection.')
      ).toBeVisible()
    })
    it.each(['/examination/reflections', '/examination/conclusion'])(
      'redirects %s to selection without an active session',
      async path => {
        const { router } = renderExamination(path)
        await screen.findByRole('radio', { name: 'Lay state' })
        expect(router.state.location.pathname).toBe('/state-of-life')
      }
    )

    it('returns to the examination list when the reflection origin is unknown', async () => {
      const { router, user } = renderExamination('/state-of-life')
      await openOverview(user)
      await act(() => router.navigate('/examination/reflections'))
      await user.click(
        screen.getByRole('button', { name: 'Return to examination' })
      )
      expect(router.state.location.pathname).toBe('/examination')
    })

    it('concludes an empty examination and returns to reflections', async () => {
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(screen.getByRole('link', { name: 'Review Reflections' }))
      await user.click(
        screen.getByRole('link', { name: 'Conclude Examination' })
      )
      expect(
        screen.getByRole('heading', {
          name: 'Take courage. Trust in His mercy.'
        })
      ).toHaveFocus()
      expect(
        screen.getByRole('heading', { name: 'Act of Contrition' })
      ).toBeVisible()
      expect(
        screen.getByText(/approved traditional prayer will appear here/)
      ).toBeVisible()
      expect(screen.getByText(/seek sacramental Confession/)).toBeVisible()
      await user.click(
        screen.getByRole('link', { name: 'Return to reflections' })
      )
      expect(
        screen.getByText('No questions have been marked for reflection.')
      ).toBeVisible()
    })
    it('reviews marks from opened examinations while offline', async () => {
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Order of Penance' })
      )
      await user.click(
        await screen.findByRole('link', { name: 'Introductory questions' })
      )
      await user.click(
        screen.getByRole('button', {
          name: 'Mark for reflection: Preparation question'
        })
      )
      await user.click(
        screen.getByRole('link', { name: 'Examination overview' })
      )
      await user.click(screen.getByRole('link', { name: 'Ten Commandments' }))
      await user.click(
        await screen.findByRole('link', { name: 'First commandment' })
      )
      mariaResponse.mockClear()
      mariaResponse.mockRejectedValue(new TypeError('offline'))
      await user.click(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      )
      await user.click(screen.getByRole('link', { name: 'Review Reflections' }))
      expect(
        screen.getByRole('heading', { name: 'Order of Penance' })
      ).toBeVisible()
      expect(
        screen.getByRole('heading', { name: 'Ten Commandments' })
      ).toBeVisible()
      expect(screen.getByText('Preparation question')).toBeVisible()
      expect(screen.getByText('First question')).toBeVisible()
      expect(mariaResponse).not.toHaveBeenCalled()
    })
    it('marks a question and removes it from the reflection summary', async () => {
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Ten Commandments' })
      )
      await user.click(
        await screen.findByRole('link', { name: 'First commandment' })
      )
      const mark = screen.getByRole('button', {
        name: 'Mark for reflection: First question'
      })
      expect(mark).toHaveAttribute('aria-pressed', 'false')
      expect(mark).toHaveTextContent(/^$/)
      await user.click(mark)
      expect(mark).toHaveAttribute('aria-pressed', 'true')
      await user.keyboard('[Space]')
      expect(mark).toHaveAttribute('aria-pressed', 'false')
      await user.keyboard('{Enter}')
      expect(mark).toHaveAttribute('aria-pressed', 'true')
      await user.click(screen.getByRole('link', { name: 'Review Reflections' }))
      expect(screen.getByText('First question')).toBeVisible()
      await user.click(
        screen.getByRole('button', {
          name: 'Remove from reflections: First question'
        })
      )
      expect(
        screen.getByText('No questions have been marked for reflection.')
      ).toBeVisible()
      await user.click(
        screen.getByRole('button', { name: 'Return to examination' })
      )
      expect(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      ).toHaveAttribute('aria-pressed', 'false')
    })
    it('shows the ordered general catalog without requesting content or adding a state-of-life examination', async () => {
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      const list = await screen.findByRole('list', { name: 'Examinations' })
      const links = within(list).getAllByRole('link')
      expect(links).toHaveLength(4)
      expect(links[0]).toHaveAccessibleName('Ten Commandments')
      expect(links[1]).toHaveAccessibleName('Church precepts')
      expect(links[2]).toHaveAccessibleName('Order of Penance')
      expect(links[3]).toHaveAccessibleName('Catholic Social Teaching')
      expect(mariaResponse.mock.calls.map(([path]) => path)).toEqual([
        categoryPath,
        statesPath,
        `${catalogRoot}/priest/examination-catalog`
      ])
    })

    it('appends the applicable state-of-life examination and opens its duties', async () => {
      const { user } = renderExamination('/state-of-life')
      await openOverview(user, 'Lay state', 'Married')
      const list = await screen.findByRole('list', { name: 'Examinations' })
      const choice = within(list).getAllByRole('link').at(-1)
      expect(choice).toHaveAccessibleName(stateOfLifeExamination.title)
      await user.click(
        within(list).getByRole('link', { name: stateOfLifeExamination.title })
      )
      await user.click(
        await screen.findByRole('link', { name: 'Duties to God' })
      )

      expect(screen.getByText('Duty question')).toBeVisible()
    })

    it('retries a catalog failure and shows a neutral successful empty state', async () => {
      const catalogPath = `${catalogRoot}/priest/examination-catalog`
      let available = false
      vi.spyOn(console, 'warn').mockImplementation(() => {})
      mariaResponse.mockImplementation(async path => {
        if (path !== catalogPath) {
          return publicCatalogResponse(path)
        }

        if (!available) {
          throw new TypeError('offline')
        }

        return { data: [] }
      })
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)

      expect(await screen.findByRole('alert')).toHaveTextContent(
        'The examination catalog could not be loaded.'
      )
      available = true
      await user.click(screen.getByRole('button', { name: 'Retry' }))
      expect(
        await screen.findByText(
          'No examinations are available for this state of life.'
        )
      ).toBeVisible()
      expect(screen.getByRole('link', { name: 'Return Home' })).toHaveAttribute(
        'href',
        '/'
      )
    })

    it('preserves marked reflections when abandoning is cancelled', async () => {
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Ten Commandments' })
      )
      await user.click(
        await screen.findByRole('link', { name: 'First commandment' })
      )
      await user.click(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      )
      await user.click(
        screen.getByRole('link', { name: 'Close examination and return home' })
      )
      await user.click(await screen.findByRole('button', { name: 'Cancel' }))
      expect(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      ).toHaveAttribute('aria-pressed', 'true')
    })

    it('shows the overview for one choice and opens an empty sectionless examination directly', async () => {
      mariaResponse.mockImplementation(async path => {
        if (path === `${catalogRoot}/priest/examination-catalog`) {
          return {
            data: [
              {
                resourceType: 'church-precepts',
                title: 'Precepts of the Church',
                path: '/api/church-precepts'
              }
            ]
          }
        }

        return publicCatalogResponse(path)
      })
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)

      expect(
        screen.getByRole('heading', { name: 'Your Examination' })
      ).toBeVisible()
      await user.click(
        await screen.findByRole('link', { name: 'Precepts of the Church' })
      )
      expect(
        await screen.findByText('There are no questions in this examination.')
      ).toBeVisible()
      expect(
        screen.queryByRole('list', { name: 'Sections' })
      ).not.toBeInTheDocument()
      expect(
        screen.getByRole('link', { name: 'Review Reflections' })
      ).toBeVisible()
    })

    it('returns from failed nested requests and retries without losing visited examinations', async () => {
      let connected = false
      vi.spyOn(console, 'warn').mockImplementation(() => {})
      mariaResponse.mockImplementation(async path => {
        if (path === '/api/commandments/2/questions' && !connected) {
          throw new TypeError('offline')
        }

        return publicCatalogResponse(path)
      })
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Church precepts' })
      )
      await screen.findByText('There are no questions in this examination.')
      await user.click(
        screen.getByRole('link', { name: 'Examination overview' })
      )

      await user.click(screen.getByRole('link', { name: 'Ten Commandments' }))
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'The examination content could not be loaded.'
      )
      await user.click(
        screen.getByRole('link', { name: 'Examination overview' })
      )
      expect(
        screen.getByRole('link', { name: 'Church precepts Visited' })
      ).toBeVisible()
      await user.click(screen.getByRole('link', { name: 'Ten Commandments' }))
      connected = true
      await user.click(screen.getByRole('button', { name: 'Retry' }))
      expect(
        await screen.findByRole('link', { name: 'First commandment' })
      ).toBeVisible()
    })

    it('uses loaded sections while offline and reports failure when reopening', async () => {
      vi.spyOn(console, 'warn').mockImplementation(() => {})
      const { user } = renderExamination('/state-of-life')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Ten Commandments' })
      )
      await user.click(
        await screen.findByRole('link', { name: 'First commandment' })
      )
      mariaResponse.mockClear()
      mariaResponse.mockRejectedValue(new TypeError('offline'))
      await user.click(screen.getByRole('link', { name: 'Next' }))
      expect(
        screen.getByText('There are no questions in this section.')
      ).toBeVisible()
      expect(mariaResponse).not.toHaveBeenCalled()
      await user.click(
        screen.getByRole('link', { name: 'Examination overview' })
      )
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'The examination catalog could not be loaded.'
      )
    })

    it('offers the opening prayer and guidance during preparation', async () => {
      const { user } = renderExamination('/state-of-life')
      await screen.findByRole('radio', { name: 'Lay state' })
      await chooseOption(user, 'Category', 'Lay state')
      await chooseOption(user, 'State of life', 'Single')
      await user.click(screen.getByRole('button', { name: 'Continue' }))
      expect(await screen.findByText('Single')).toBeVisible()
      expect(
        screen.getByText(
          'To live faithfully and generously in the circumstances of your present life.'
        )
      ).toBeVisible()
      expect(
        await screen.findByText(/Come, Holy Ghost, fill the hearts/)
      ).toBeVisible()
      expect(
        screen.queryByRole('link', { name: 'Change state of life' })
      ).not.toBeInTheDocument()
      expect(
        screen.getByText(/private reminder, never a judgment/)
      ).toBeVisible()
    })
    it('opens spiritual preparation using only choice-independent requests and URLs', async () => {
      const { router, user } = renderExamination()
      await user.click(screen.getByRole('link', { name: 'Begin Examination' }))
      await screen.findByRole('radio', { name: 'Lay state' })
      await chooseOption(user, 'Category', 'Lay state')
      await chooseOption(user, 'State of life', 'Married')
      await user.click(screen.getByRole('button', { name: 'Continue' }))

      expect(
        await screen.findByRole('heading', { name: 'In the presence of God.' })
      ).toHaveFocus()
      expect(router.state.location).toMatchObject({
        pathname: '/preparation',
        search: '',
        hash: '',
        state: null
      })
      expect(mariaResponse.mock.calls.map(([path]) => path)).toEqual([
        categoryPath,
        statesPath
      ])
    })
    it('starts fresh after Home even when session storage is unavailable', async () => {
      vi.spyOn(window, 'sessionStorage', 'get').mockImplementation(() => {
        throw new DOMException('Storage unavailable', 'SecurityError')
      })
      const { user } = renderExamination('/state-of-life')
      await screen.findByRole('radio', { name: 'Lay state' })
      await chooseOption(user, 'Category', 'Lay state')
      await chooseOption(user, 'State of life', 'Married')
      await user.click(screen.getByRole('button', { name: 'Continue' }))
      await screen.findByRole('heading', { name: 'In the presence of God.' })
      await user.click(
        screen.getByRole('link', { name: 'Close examination and return home' })
      )
      expect(
        screen.queryByRole('link', {
          name: 'Close examination and return home'
        })
      ).not.toBeInTheDocument()
      await user.click(
        await screen.findByRole('link', { name: 'Begin Examination' })
      )

      expect(
        await screen.findByRole('radio', { name: 'Lay state' })
      ).not.toBeChecked()
      expect(
        screen.queryByRole('group', { name: 'State of life' })
      ).not.toBeInTheDocument()
      expect(
        screen.queryByRole('button', { name: 'Continue' })
      ).not.toBeInTheDocument()
    })
    it('returns to selection when preparation is opened without an in-memory session', async () => {
      renderExamination('/preparation')

      expect(
        await screen.findByRole('heading', {
          name: 'Every soul walks a different road.'
        })
      ).toBeVisible()
    })
  })

  describe('catalog refreshes and failures', () => {
    it('offers a retry when the initial catalog request fails', async () => {
      vi.spyOn(console, 'warn').mockImplementationOnce(() => {})
      mariaResponse.mockRejectedValueOnce(new Error('HTTP 503'))
      const { user } = renderExamination('/state-of-life')

      expect(await screen.findByRole('alert')).toHaveTextContent(
        'State of life options could not be loaded.'
      )
      await user.click(screen.getByRole('button', { name: 'Try again' }))

      expect(
        await screen.findByRole('radio', { name: 'Lay state' })
      ).toBeVisible()
    })
    it('propagates an aborted catalog request instead of treating it as a load failure', async () => {
      const controller = new AbortController()
      mariaResponse.mockImplementation(
        (_path, signal) =>
          new Promise((_resolve, reject) => {
            signal.addEventListener('abort', () => reject(new Error('aborted')))
          })
      )
      const result = clientLoader({
        request: new Request('http://localhost/examination', {
          signal: controller.signal
        })
      })
      controller.abort()
      await expect(result).rejects.toThrow('HTTP request aborted')
    })
  })
})
