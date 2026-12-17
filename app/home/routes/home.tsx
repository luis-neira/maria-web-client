import { Anchor, Text, Title } from '@mantine/core'
import { useEffect, useRef, useState } from 'react'
import { href, Link } from 'react-router'
import { useExaminationSessionStore } from '../../examination-session-context'
import styles from './home.module.css'

export function meta() {
  return [{ title: 'Examination of Conscience' }]
}

export default function Home() {
  const examinationSession = useExaminationSessionStore()
  const [interacted, setInteracted] = useState(false)
  const [entering, setEntering] = useState(false)
  const visited = useRef(false)

  useEffect(() => {
    examinationSession.clear()

    if (visited.current) {
      return
    }

    visited.current = true
    try {
      if (!sessionStorage.getItem('home-visited')) {
        sessionStorage.setItem('home-visited', 'true')
        setEntering(true)
      }
    } catch {
      // If session storage is unavailable, show the page without animation.
    }
  }, [examinationSession])

  return (
    <section
      className={
        entering ? `${styles.home} ${styles.homeEntering}` : styles.home
      }
      data-home
      aria-labelledby="home-title"
    >
      <div className={styles.homeContent}>
        <Text className={styles.homeGreeting}>Pax vobiscum</Text>
        <Title id="home-title" className={styles.homeTitle}>
          Examination of Conscience
        </Title>
        <Text component="p" className={styles.homeWelcome}>
          Of all the journeys you may undertake, none is greater than the
          journey toward God.
        </Text>
        <Text component="p" className={styles.homeDescription}>
          A Catholic guide to examining your conscience in the light of the
          faith.
        </Text>
        <div className={styles.homeSeparator} aria-hidden="true">
          <span />
        </div>
        <nav
          aria-label="Explore"
          className={
            interacted
              ? `${styles.homeMenu} ${styles.homeMenuInteracted}`
              : styles.homeMenu
          }
          onFocus={() => setInteracted(true)}
          onPointerEnter={() => setInteracted(true)}
        >
          <Anchor
            component={Link}
            to={href('/state-of-life')}
            className={styles.homeLink}
          >
            <span aria-hidden="true">†</span>
            <span>Begin Examination</span>
            <span aria-hidden="true">†</span>
          </Anchor>
        </nav>
      </div>
    </section>
  )
}
