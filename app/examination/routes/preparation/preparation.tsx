import { Anchor, Stack } from '@mantine/core'
import { useEffect, useRef } from 'react'
import { href, Link, Navigate, useRouteLoaderData } from 'react-router'
import { RoleText, RoleTitle } from '../../../typography'
import { Bookmark } from '../../components/bookmark'
import { stateDescriptions } from '../../state-descriptions'
import { type clientLoader, useExaminationSession } from '../examination-layout'
import { examinationRouteId, examinationWorkspacePath } from '../route-ids'
import styles from './preparation.module.css'

export function meta() {
  return [{ title: 'Spiritual preparation | Examination of Conscience' }]
}

export default function SpiritualPreparation() {
  const { confirmedStateOfLifeKey } = useExaminationSession()
  const loaderData = useRouteLoaderData<typeof clientLoader>(examinationRouteId)
  const selected = loaderData?.catalog?.statesOfLife.find(
    ({ key }) => key === confirmedStateOfLifeKey
  )
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    heading.current?.focus()
  }, [])

  if (confirmedStateOfLifeKey === undefined) {
    return <Navigate to={href('/state-of-life')} replace />
  }

  return (
    <Stack gap="lg" className={styles.preparation}>
      <RoleText variant="eyebrow-label" className={styles.eyebrow}>
        Preparation
      </RoleText>
      <RoleTitle
        variant="literary-page-heading"
        ref={heading}
        tabIndex={-1}
        className={styles.title}
      >
        In the presence of God.
      </RoleTitle>
      {selected && (
        <section className={styles.recognition} aria-label="Your state of life">
          <RoleText variant="eyebrow-label" className={styles.eyebrow}>
            Your state of life
          </RoleText>
          <RoleTitle
            order={2}
            variant="chapter-heading"
            className={styles.stateName}
          >
            {selected.title}
          </RoleTitle>
          {stateDescriptions[selected.key] && (
            <RoleText
              variant="supporting-text"
              className={styles.stateDescription}
            >
              {stateDescriptions[selected.key]}
            </RoleText>
          )}
        </section>
      )}
      <RoleText variant="sage-guidance">
        Before you look within, turn your heart toward Him.
      </RoleText>
      <div className={styles.ornament} aria-hidden="true">
        <span />
      </div>
      <RoleText variant="eyebrow-label" className={styles.eyebrow}>
        Opening prayer
      </RoleText>
      <RoleText variant="prayer">
        Come, Holy Ghost, fill the hearts of Thy faithful and kindle in them the
        fire of Thy love.
      </RoleText>
      <RoleText variant="supporting-text" className={styles.description}>
        Reflect honestly before God. Take your time.
      </RoleText>
      <div className={styles.guidance}>
        <Bookmark className={styles.bookmark} />
        <div>
          <RoleText variant="supporting-text">Mark for reflection</RoleText>
          <RoleText variant="supporting-text" className={styles.guidanceText}>
            When a question speaks to your heart, you may use the bookmark
            symbol to keep it for reflection. It is simply a private reminder,
            never a judgment or an admission of sin.
          </RoleText>
        </div>
      </div>
      <Anchor
        className={styles.primary}
        component={Link}
        to={href(examinationWorkspacePath)}
      >
        <RoleText component="span" variant="primary-menu-choice">
          <span aria-hidden="true">†</span>
          Continue to the examination
          <span aria-hidden="true">†</span>
        </RoleText>
      </Anchor>
    </Stack>
  )
}
