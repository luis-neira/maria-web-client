import type { CatalogEntry } from '@services/examination-catalog'
import { useOutletContext } from 'react-router'
import type { Section } from '../../examination-content'
import { NavigationRow, overviewPath } from './overview'
import styles from './overview.module.css'
import type { ScreenContext } from './screen-context'

export default function SectionListScreen() {
  const { entry, sections, visitedSections } = useOutletContext<ScreenContext>()

  return entry && sections ? (
    <SectionList entry={entry} sections={sections} visited={visitedSections} />
  ) : null
}

function SectionList({
  entry,
  sections,
  visited
}: {
  entry: CatalogEntry
  sections: Section[]
  visited: string[]
}) {
  return (
    <ul className={styles.navigationList} aria-label="Sections">
      {sections.map(item => (
        <NavigationRow
          key={item.key}
          title={item.title}
          citation={item.citation}
          to={overviewPath(entry, item)}
          visited={visited.includes(item.key)}
        />
      ))}
    </ul>
  )
}
