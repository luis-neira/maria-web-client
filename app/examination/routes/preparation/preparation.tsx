import { Anchor, Stack, Text, Title } from '@mantine/core'
import { useEffect, useRef } from 'react'
import { href, Link, Navigate } from 'react-router'
import { useExaminationSession } from '../examination-layout'
import { examinationWorkspacePath } from '../route-ids'
import styles from './preparation.module.css'

export function meta() {
  return [{ title: 'Spiritual preparation | Examination of Conscience' }]
}

export default function SpiritualPreparation() {
  const { confirmedStateOfLifeKey } = useExaminationSession()
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    heading.current?.focus()
  }, [])

  if (confirmedStateOfLifeKey === undefined) {
    return <Navigate to={href('/examination')} replace />
  }

  return (
    <Stack gap="lg" className={styles.preparation}>
      <Text className={styles.eyebrow}>Preparation</Text>
      <Title ref={heading} tabIndex={-1} className={styles.title}>
        In the presence of God.
      </Title>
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
        <svg aria-hidden="true" viewBox="0 0 24 28" className={styles.bookmark}>
          <path
            d="M5 3H19V24L12 19 5 24Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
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
      <Anchor component={Link} to={href('/examination')}>
        Change state of life
      </Anchor>
    </Stack>
  )
}
