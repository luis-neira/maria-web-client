import { Anchor } from '@mantine/core'
import { useEffect, useRef, useState } from 'react'
import { href, Link } from 'react-router'
import { useExaminationSessionStore } from '../../examination-session-context'
import { RoleText, RoleTitle } from '../../typography'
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
        <RoleText variant="latin-greeting" className={styles.homeGreeting}>
          Pax vobiscum
        </RoleText>
        <RoleTitle
          variant="ceremonial-title"
          id="home-title"
          className={styles.homeTitle}
        >
          Examination of Conscience
        </RoleTitle>
        <RoleText variant="sage-guidance" className={styles.homeWelcome}>
          Of all the journeys you may undertake, none is greater than the
          journey toward God.
        </RoleText>
        <RoleText variant="supporting-text" className={styles.homeDescription}>
          A Catholic guide to examining your conscience in the light of the
          faith.
        </RoleText>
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
          <RoleText variant="primary-menu-choice" component="div">
            <Anchor
              component={Link}
              to={href('/state-of-life')}
              className={styles.homeLink}
            >
              <span aria-hidden="true">†</span>
              <RoleText variant="primary-menu-choice" component="span">
                Begin Examination
              </RoleText>
              <span aria-hidden="true">†</span>
            </Anchor>
          </RoleText>
        </nav>
      </div>
    </section>
  )
}
