import { Button, Stack, Text, Title } from '@mantine/core'
import type { CatalogOption } from '@services/state-of-life-choices'
import { type ChangeEvent, useReducer, useRef } from 'react'
import {
  href,
  Navigate,
  useNavigate,
  useRevalidator,
  useRouteLoaderData
} from 'react-router'
import { LoadFailure } from '../../components/load-failure'
import { type clientLoader, useExaminationSession } from '../examination-layout'
import { examinationRouteId, examinationWorkspacePath } from '../route-ids'
import styles from './select.module.css'

export function meta() {
  return [{ title: 'Choose your state of life | Examination of Conscience' }]
}

type SelectionDraft = {
  categoryKey: string | undefined
  stateOfLifeKey: string | undefined
}

type SelectionAction =
  | { type: 'categoryChanged'; key: string }
  | {
      type: 'stateOfLifeChanged'
      key: string
      categoryKey: string | undefined
    }

function assertNever(action: never): never {
  throw new Error(`Unexpected selection action: ${JSON.stringify(action)}`)
}

function selectionReducer(draft: SelectionDraft, action: SelectionAction) {
  switch (action.type) {
    case 'categoryChanged':
      return { categoryKey: action.key, stateOfLifeKey: undefined }
    case 'stateOfLifeChanged':
      return {
        categoryKey: draft.categoryKey ?? action.categoryKey,
        stateOfLifeKey: action.key
      }
    default:
      return assertNever(action)
  }
}

export default function SelectStateOfLife() {
  const loaderData = useRouteLoaderData<typeof clientLoader>(examinationRouteId)

  const { confirmedStateOfLifeKey, onSelectionCleared, onSelectionConfirmed } =
    useExaminationSession()

  const [draft, dispatch] = useReducer(selectionReducer, {
    categoryKey: undefined,
    stateOfLifeKey: confirmedStateOfLifeKey
  })

  const { revalidate, state } = useRevalidator()
  const navigate = useNavigate()
  const continuing = useRef(false)

  if (confirmedStateOfLifeKey && !continuing.current) {
    return <Navigate to={href(examinationWorkspacePath)} replace />
  }

  if (!loaderData) {
    throw new Error(
      'The examination route did not provide catalog loader data.'
    )
  }

  const { catalog } = loaderData
  const categoryKey =
    draft.categoryKey ??
    catalog?.statesOfLife.find(({ key }) => key === draft.stateOfLifeKey)
      ?.stateOfLifeCategoryKey

  const category = catalog?.categories.find(({ key }) => key === categoryKey)
  const choices = category
    ? catalog?.statesOfLife.filter(
        option => option.stateOfLifeCategoryKey === category.key
      )
    : undefined

  const selected = choices?.find(({ key }) => key === draft.stateOfLifeKey)

  function handleRetry() {
    void revalidate()
  }

  function handleCategoryChange(key: string) {
    onSelectionCleared(() => dispatch({ type: 'categoryChanged', key }))
  }

  function handleStateOfLifeChange(key: string) {
    onSelectionCleared(() =>
      dispatch({ type: 'stateOfLifeChanged', key, categoryKey })
    )
  }

  function handleContinue() {
    if (selected) {
      continuing.current = true
      onSelectionConfirmed(selected.key)
      void navigate(href('/preparation'))
    }
  }

  function renderCatalogContent() {
    if (!catalog) {
      return (
        <LoadFailure
          message="State of life options could not be loaded."
          onRetry={handleRetry}
          retryLabel="Try again"
          retryButtonProps={{
            size: 'md',
            mih: '2.75rem',
            loading: state === 'loading'
          }}
        />
      )
    }

    if (catalog.categories.length === 0) {
      return <Text>No categories are available.</Text>
    }

    return (
      <>
        <OptionGroup
          legend="Category"
          prompt="What is your state in life?"
          name="state-of-life-category"
          options={catalog.categories}
          selectedKey={category?.key}
          onChange={handleCategoryChange}
        />
        {choices && (
          <OptionGroup
            legend="State of life"
            prompt="Which best describes you?"
            separated
            name="state-of-life"
            options={choices}
            selectedKey={selected?.key}
            onChange={handleStateOfLifeChange}
          >
            {choices.length === 0 && (
              <Text>No states of life are available in this category.</Text>
            )}
          </OptionGroup>
        )}
        {selected && (
          <Button
            variant="subtle"
            className={styles.continue}
            size="md"
            mih="3.25rem"
            onClick={handleContinue}
          >
            <span aria-hidden="true">†</span>
            Continue
            <span aria-hidden="true">†</span>
          </Button>
        )}
      </>
    )
  }

  return (
    <Stack gap="lg" className={styles.selection}>
      <Text className={styles.eyebrow}>Before we begin</Text>
      <Title className={styles.title}>Every soul walks a different road.</Title>
      <Text className={styles.description}>
        Let us consider the life entrusted to you.
      </Text>
      <div className={styles.ornament} aria-hidden="true">
        <span />
      </div>

      {renderCatalogContent()}
    </Stack>
  )
}

function OptionGroup({
  legend,
  prompt,
  separated = false,
  name,
  options,
  selectedKey,
  onChange,
  children
}: {
  legend: string
  prompt: string
  separated?: boolean
  name: string
  options: CatalogOption[]
  selectedKey: string | undefined
  onChange: (key: string) => void
  children?: React.ReactNode
}) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.currentTarget.value)
  }

  return (
    <fieldset
      className={
        separated
          ? `${styles.examinationOptions} ${styles.separated}`
          : styles.examinationOptions
      }
    >
      <legend className={styles.visuallyHidden}>{legend}</legend>
      <Title order={2} className={styles.prompt}>
        {prompt}
      </Title>
      {options.map(({ key, title }) => (
        <label key={key}>
          <input
            type="radio"
            name={name}
            value={key}
            checked={selectedKey === key}
            onChange={handleChange}
          />
          <span aria-hidden="true" className={styles.dagger}>
            †
          </span>
          {title}
          <span aria-hidden="true" className={styles.dagger}>
            †
          </span>
        </label>
      ))}
      {children}
    </fieldset>
  )
}
