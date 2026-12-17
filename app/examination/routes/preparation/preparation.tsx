import { Anchor, Stack, Text, Title } from '@mantine/core'
import { useEffect, useRef } from 'react'
import { href, Link, Navigate, useRouteLoaderData } from 'react-router'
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
      <Text className={styles.eyebrow}>Preparation</Text>
      <Title ref={heading} tabIndex={-1} className={styles.title}>
        In the presence of God.
      </Title>
      {selected && (
        <section className={styles.recognition} aria-label="Your state of life">
          <Text className={styles.eyebrow}>Your state of life</Text>
          <Text className={styles.stateName}>{selected.title}</Text>
          {stateDescriptions[selected.key] && (
            <Text className={styles.stateDescription}>
              {stateDescriptions[selected.key]}
            </Text>
          )}
        </section>
      )}
      <Text className={styles.introduction}>
        Before you look within, turn your heart toward Him.
      </Text>
      <div className={styles.ornament} aria-hidden="true">
        <span />
      </div>
      <Text className={styles.eyebrow}>Opening prayer</Text>
      <Text className={styles.prayer}>
        Come, Holy Ghost, fill the hearts of Thy faithful and kindle in them the
        fire of Thy love.
      </Text>
      <Text className={styles.description}>
        Reflect honestly before God. Take your time.
      </Text>
      <div className={styles.guidance}>
        <Bookmark className={styles.bookmark} />
        <div>
          <Text fw={600}>Mark for reflection</Text>
          <Text className={styles.guidanceText}>
            When a question speaks to your heart, you may use the bookmark
            symbol to keep it for reflection. It is simply a private reminder,
            never a judgment or an admission of sin.
          </Text>
        </div>
      </div>
      <Anchor
        className={styles.primary}
        component={Link}
        to={href(examinationWorkspacePath)}
      >
        <span aria-hidden="true">†</span>
        Continue to the examination
        <span aria-hidden="true">†</span>
      </Anchor>
    </Stack>
  )
}
