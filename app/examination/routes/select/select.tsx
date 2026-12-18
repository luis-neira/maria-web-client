import { Button, Stack, Text } from '@mantine/core'
import type { CatalogOption } from '@services/state-of-life-choices'
import { type ChangeEvent, type KeyboardEvent, useReducer, useRef } from 'react'
import {
  href,
  Navigate,
  useNavigate,
  useRevalidator,
  useRouteLoaderData
} from 'react-router'
import { RoleText, RoleTitle } from '../../../typography'
import { LoadFailure } from '../../components/load-failure'
import { stateDescriptions } from '../../state-descriptions'
import { type clientLoader, useExaminationSession } from '../examination-layout'
import { examinationRouteId, examinationWorkspacePath } from '../route-ids'
import styles from './select.module.css'

const categoryDescriptions: Record<string, string> = {
  'lay-state': 'To seek holiness amid the ordinary circumstances of the world.',
  'clerical-state': 'To serve God and His people through sacred ministry.',
  'consecrated-life': 'To dedicate one’s life to God in a particular way.'
}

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
    if (key === categoryKey) {
      return
    }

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
          descriptions={categoryDescriptions}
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
            descriptions={stateDescriptions}
            selectedKey={selected?.key}
            onChange={handleStateOfLifeChange}
          >
            {choices.length === 0 && (
              <Text>No states of life are available in this category.</Text>
            )}
          </OptionGroup>
        )}
        {selected && (
          <div className={styles.recognition}>
            <RoleText variant="eyebrow-label" className={styles.eyebrow}>
              Your state of life
            </RoleText>
            <RoleTitle
              component="strong"
              order={2}
              variant="chapter-heading"
              className={styles.selectedTitle}
            >
              {selected.title}
            </RoleTitle>
            <RoleText variant="supporting-text">Your journey awaits.</RoleText>
          </div>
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
            <RoleText component="span" variant="primary-menu-choice">
              Continue
            </RoleText>
            <span aria-hidden="true">†</span>
          </Button>
        )}
      </>
    )
  }

  return (
    <Stack gap="lg" className={styles.selection}>
      <RoleText variant="eyebrow-label" className={styles.eyebrow}>
        Before we begin
      </RoleText>
      <RoleTitle variant="literary-page-heading" className={styles.title}>
        Every soul walks a different road.
      </RoleTitle>
      <RoleText variant="supporting-text" className={styles.description}>
        Let us consider the life entrusted to you.
      </RoleText>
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
  descriptions,
  selectedKey,
  onChange,
  children
}: {
  legend: string
  prompt: string
  separated?: boolean
  name: string
  options: CatalogOption[]
  descriptions: Record<string, string>
  selectedKey: string | undefined
  onChange: (key: string) => void
  children?: React.ReactNode
}) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.currentTarget.value)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()
      onChange(event.currentTarget.value)
    }

    if (
      ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)
    ) {
      event.preventDefault()
      const radios = Array.from(
        event.currentTarget.closest('fieldset')?.querySelectorAll('input') ?? []
      )
      const direction =
        event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1
      const index = radios.indexOf(event.currentTarget)
      radios[(index + direction + radios.length) % radios.length]?.focus()
    }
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
      <RoleTitle variant="chapter-heading" order={2} className={styles.prompt}>
        {prompt}
      </RoleTitle>
      {options.map(({ key, title }) => (
        <div key={key} className={styles.option}>
          <label>
            <input
              type="radio"
              name={name}
              value={key}
              checked={selectedKey === key}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              tabIndex={0}
              aria-describedby={
                descriptions[key] ? `${name}-${key}-description` : undefined
              }
            />
            <RoleText
              component="span"
              variant={
                selectedKey === key
                  ? 'selected-menu-choice'
                  : 'primary-menu-choice'
              }
              className={styles.optionLabel}
            >
              <span aria-hidden="true" className={styles.dagger}>
                †
              </span>
              {title}
              <span aria-hidden="true" className={styles.dagger}>
                †
              </span>
            </RoleText>
          </label>
          {descriptions[key] && (
            <RoleText
              variant="supporting-text"
              id={`${name}-${key}-description`}
              className={styles.optionDescription}
            >
              {descriptions[key]}
            </RoleText>
          )}
        </div>
      ))}
      {children}
    </fieldset>
  )
}
