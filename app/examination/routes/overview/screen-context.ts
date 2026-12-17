import type { CatalogEntry } from '@services/examination-catalog'
import type { Section } from '../../examination-content'
import type { useExaminationSession } from '../examination-layout'

export type ScreenContext = {
  catalog?: CatalogEntry[]
  entry?: CatalogEntry
  sections?: Section[]
  currentSection?: Section
  visitedExaminations: string[]
  visitedSections: string[]
  session: ReturnType<typeof useExaminationSession>['session']
  onToggleMark: ReturnType<typeof useExaminationSession>['onToggleMark']
}
