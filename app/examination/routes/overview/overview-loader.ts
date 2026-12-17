import type { CatalogEntry } from '@services/examination-catalog'
import { href, redirect } from 'react-router'
import type { ClientDependencies } from '../../../client-dependencies'
import type { ExaminationContent } from '../../examination-content'
import type { Route } from './+types/overview'

type Snapshot<T> = { status: 'ready'; data: T } | { status: 'error' }

export function createOverviewLoader({
  examinationCatalogService,
  examinationContentServices,
  examinationSession
}: ClientDependencies) {
  return async function clientLoader({
    request,
    params
  }: Pick<Route.ClientLoaderArgs, 'request' | 'params'>) {
    const selection = examinationSession.getSnapshot()?.confirmedStateOfLifeKey

    if (!selection) {
      throw redirect(href('/state-of-life'))
    }

    let catalog: Snapshot<CatalogEntry[]>
    try {
      catalog = {
        status: 'ready',
        data: (
          await examinationCatalogService.loadCatalog(selection, request.signal)
        ).filter(
          item => !['reflections', 'conclusion'].includes(item.resourceType)
        )
      }
    } catch (error) {
      if (request.signal.aborted) {
        throw error
      }

      console.warn('Could not load the examination catalog.', error)

      return {
        catalog: { status: 'error' } as Snapshot<CatalogEntry[]>,
        entry: undefined,
        content: undefined
      }
    }

    const entry = catalog.data.find(
      item => item.resourceType === params.examination
    )

    let content: Snapshot<ExaminationContent> | undefined

    if (entry) {
      try {
        content = {
          status: 'ready',
          data: await examinationContentServices[entry.resourceType](
            entry.path,
            request.signal
          )
        }
      } catch (error) {
        if (request.signal.aborted) {
          throw error
        }

        console.warn('Could not load examination content.', error)
        content = { status: 'error' }
      }
    }

    return { catalog, entry, content }
  }
}
