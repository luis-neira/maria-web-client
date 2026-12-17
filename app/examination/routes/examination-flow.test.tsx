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
import ExaminationLayout, {
  clientLoader,
  shouldRevalidate
} from './examination-layout'
import { createExaminationLayoutLoader } from './examination-layout-loader'
import ExaminationOverview, {
  shouldRevalidate as workspaceShouldRevalidate
} from './overview/overview'
import { createOverviewLoader } from './overview/overview-loader'
import SpiritualPreparation from './preparation/preparation'
import {
  examinationRouteId,
  examinationWorkspacePattern,
  examinationWorkspaceRouteId
} from './route-ids'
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
            path: '/examination',
            Component: ExaminationLayout,
            loader: createExaminationLayoutLoader(clientDependencies),
            shouldRevalidate,
            HydrateFallback: Loading,
            children: [
              { index: true, Component: SelectStateOfLife },
              { path: 'preparation', Component: SpiritualPreparation },
              {
                id: examinationWorkspaceRouteId,
                path: examinationWorkspacePattern,
                Component: ExaminationOverview,
                loader: createOverviewLoader(clientDependencies),
                shouldRevalidate: workspaceShouldRevalidate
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
    it('reveals one category’s choices and clears an incompatible selection', async () => {
      const { user } = renderExamination('/examination')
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
    it('opens selection when the workspace has no session', async () => {
      renderExamination('/examination/overview')
      expect(
        await screen.findByRole('radio', { name: 'Lay state' })
      ).toBeVisible()
    })
    it('refetches a reopened examination but preserves the marked wording', async () => {
      const { user } = renderExamination('/examination')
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
      const { user, router } = renderExamination('/examination')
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
    it('concludes an empty examination and returns to reflections', async () => {
      const { user } = renderExamination('/examination')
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
      const { user } = renderExamination('/examination')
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
      const { user } = renderExamination('/examination')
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
      await user.click(mark)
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
      const { user } = renderExamination('/examination')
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
      const { user } = renderExamination('/examination')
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
      const { user } = renderExamination('/examination')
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

    it('starts a fresh session when changing the state of life', async () => {
      const { router, user } = renderExamination('/examination')
      await openOverview(user)
      await screen.findByRole('list', { name: 'Examinations' })
      await user.click(
        screen.getByRole('button', { name: 'Change state of life' })
      )
      expect(
        await screen.findByRole('radio', { name: 'Clerical state' })
      ).not.toBeChecked()
      await act(() => router.navigate(-1))
      expect(
        await screen.findByRole('radio', { name: 'Lay state' })
      ).toBeVisible()
      await openOverview(user, 'Lay state', 'Married')
      expect(
        await screen.findByRole('link', { name: stateOfLifeExamination.title })
      ).toBeVisible()
    })

    it('protects marked reflections when changing state of life', async () => {
      const { router, user } = renderExamination('/examination')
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
      await act(() => router.navigate(-1))
      expect(
        screen.getByRole('button', {
          name: 'Mark for reflection: First question'
        })
      ).toHaveAttribute('aria-pressed', 'true')
      await act(() => router.navigate(1))
      await user.click(
        screen.getByRole('button', { name: 'Change state of life' })
      )
      expect(await screen.findByRole('dialog')).toHaveTextContent('marked')
      await user.click(screen.getByRole('button', { name: 'Cancel' }))
      await user.click(screen.getByRole('link', { name: 'Review Reflections' }))
      expect(screen.getByText('First question')).toBeVisible()
      await user.click(
        screen.getByRole('button', { name: 'Return to examination' })
      )
      await user.click(
        screen.getByRole('button', { name: 'Change state of life' })
      )
      await user.click(
        screen.getByRole('button', { name: 'Discard reflections' })
      )
      expect(
        await screen.findByRole('radio', { name: 'Clerical state' })
      ).not.toBeChecked()
      await act(() => router.navigate(-1))
      expect(
        await screen.findByRole('radio', { name: 'Lay state' })
      ).toBeVisible()
    })

    it('preserves marked reflections when abandoning is cancelled', async () => {
      const { user } = renderExamination('/examination')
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

    it('keeps loaded content when a visitor interrupts a pending state-of-life change', async () => {
      const { router, user } = renderExamination('/examination')
      await openOverview(user)
      await user.click(
        await screen.findByRole('link', { name: 'Ten Commandments' })
      )
      await screen.findByRole('list', { name: 'Sections' })
      await act(() => router.navigate('/examination/overview?source=reader'))

      mariaResponse.mockImplementation(async (path, signal) => {
        if (path === categoryPath) {
          return new Promise((_resolve, reject) => {
            signal.addEventListener('abort', () => reject(new Error('aborted')))
          })
        }

        return publicCatalogResponse(path)
      })
      await user.click(
        screen.getByRole('button', { name: 'Change state of life' })
      )
      expect(router.state.navigation.state).toBe('loading')

      await user.click(
        screen.getByRole('link', { name: 'Ten Commandments Visited' })
      )
      expect(
        await screen.findByRole('link', { name: 'First commandment' })
      ).toBeVisible()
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
      const { user } = renderExamination('/examination')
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
      const { user } = renderExamination('/examination')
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
      const { user } = renderExamination('/examination')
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
      const { user } = renderExamination('/examination')
      await screen.findByRole('radio', { name: 'Lay state' })
      await chooseOption(user, 'Category', 'Lay state')
      await chooseOption(user, 'State of life', 'Single')
      await user.click(screen.getByRole('button', { name: 'Continue' }))
      expect(
        await screen.findByText(/Come, Holy Ghost, fill the hearts/)
      ).toBeVisible()
      expect(
        screen.getByRole('link', { name: 'Change state of life' })
      ).toBeVisible()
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
        pathname: '/examination/preparation',
        search: '',
        hash: '',
        state: null
      })
      expect(mariaResponse.mock.calls.map(([path]) => path)).toEqual([
        categoryPath,
        statesPath
      ])
    })
    it.each([
      ['Category', 'Clerical state'],
      ['State of life', 'Single']
    ])(
      'clears the confirmed choice when editing %s after going back',
      async (group, option) => {
        const { router, user } = renderExamination('/examination')
        await screen.findByRole('radio', { name: 'Lay state' })
        await chooseOption(user, 'Category', 'Lay state')
        await chooseOption(user, 'State of life', 'Married')
        await user.click(screen.getByRole('button', { name: 'Continue' }))
        await screen.findByRole('heading', { name: 'In the presence of God.' })

        await act(() => router.navigate(-1))
        expect(screen.getByRole('radio', { name: 'Married' })).toBeChecked()
        await chooseOption(user, group, option)
        await act(() => router.navigate(1))

        expect(
          await screen.findByRole('heading', {
            name: 'Every soul walks a different road.'
          })
        ).toBeVisible()
      }
    )
    it('starts fresh after Home even when session storage is unavailable', async () => {
      vi.spyOn(window, 'sessionStorage', 'get').mockImplementation(() => {
        throw new DOMException('Storage unavailable', 'SecurityError')
      })
      const { user } = renderExamination('/examination')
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
      renderExamination('/examination/preparation')

      expect(
        await screen.findByRole('heading', {
          name: 'Every soul walks a different road.'
        })
      ).toBeVisible()
    })
  })

  describe('catalog refreshes and failures', () => {
    it('keeps the confirmed choice when catalog revalidation fails', async () => {
      const { router, user } = renderExamination('/examination')
      await screen.findByRole('radio', { name: 'Lay state' })
      await chooseOption(user, 'Category', 'Lay state')
      await chooseOption(user, 'State of life', 'Married')
      await user.click(screen.getByRole('button', { name: 'Continue' }))
      await screen.findByRole('heading', { name: 'In the presence of God.' })

      vi.spyOn(console, 'warn').mockImplementationOnce(() => {})
      mariaResponse.mockRejectedValueOnce(new TypeError('Failed to fetch'))
      await act(() => router.revalidate())

      expect(
        screen.getByRole('heading', { name: 'In the presence of God.' })
      ).toBeVisible()

      await act(() => router.navigate(-1))
      expect(screen.getByRole('alert')).toHaveTextContent(
        'State of life options could not be loaded.'
      )
      await user.click(screen.getByRole('button', { name: 'Try again' }))

      expect(
        await screen.findByRole('radio', { name: 'Married' })
      ).toBeChecked()
    })
    it('keeps the draft category when a refresh removes the edited state of life', async () => {
      const { router, user } = renderExamination('/examination')
      await screen.findByRole('radio', { name: 'Lay state' })
      await chooseOption(user, 'Category', 'Lay state')
      await chooseOption(user, 'State of life', 'Married')
      await user.click(screen.getByRole('button', { name: 'Continue' }))
      await screen.findByRole('heading', { name: 'In the presence of God.' })

      await act(() => router.navigate(-1))
      await chooseOption(user, 'State of life', 'Single')
      mariaResponse.mockImplementation(async input => {
        const url = String(input)

        if (new URL(url, 'http://localhost').pathname === statesPath) {
          return { data: states.filter(({ key }) => key !== 'single') }
        }

        return publicCatalogResponse(url)
      })
      await act(() => router.revalidate())

      expect(screen.getByRole('radio', { name: 'Lay state' })).toBeChecked()
      expect(
        screen.queryByRole('radio', { name: 'Single' })
      ).not.toBeInTheDocument()
      expect(
        screen.queryByRole('button', { name: 'Continue' })
      ).not.toBeInTheDocument()
    })
    it('offers a retry when the initial catalog request fails', async () => {
      vi.spyOn(console, 'warn').mockImplementationOnce(() => {})
      mariaResponse.mockRejectedValueOnce(new Error('HTTP 503'))
      const { user } = renderExamination('/examination')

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
