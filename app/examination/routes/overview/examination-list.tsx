import { Text } from '@mantine/core'
import type { CatalogEntry } from '@services/examination-catalog'
import { useOutletContext } from 'react-router'
import { descriptions, NavigationRow, overviewPath } from './overview'
import styles from './overview.module.css'
import type { ScreenContext } from './screen-context'

export default function ExaminationListScreen() {
  const { catalog, visitedExaminations } = useOutletContext<ScreenContext>()

  return catalog ? (
    <ExaminationList catalog={catalog} visited={visitedExaminations} />
  ) : null
}

function ExaminationList({
  catalog,
  visited
}: {
  catalog: CatalogEntry[]
  visited: string[]
}) {
  if (catalog.length === 0) {
    return <Text>No examinations are available for this state of life.</Text>
  }

  return (
    <ul className={styles.navigationList} aria-label="Examinations">
      {catalog.map(item => (
        <NavigationRow
          key={item.key}
          title={item.title}
          description={descriptions[item.resourceType]}
          to={overviewPath(item)}
          visited={visited.includes(item.key)}
        />
      ))}
    </ul>
  )
}
