import type { ClientDependencies } from '../../client-dependencies'
import type { Route } from './+types/examination-layout'

export function createExaminationLayoutLoader({
  stateOfLifeCatalogService
}: ClientDependencies) {
  return async function clientLoader({
    request
  }: Pick<Route.ClientLoaderArgs, 'request'>) {
    try {
      return {
        catalog: await stateOfLifeCatalogService.loadCatalog(request.signal)
      }
    } catch (error) {
      if (request.signal.aborted) {
        throw error
      }

      console.warn('Could not load the public state-of-life catalog.', error)

      return { catalog: null }
    }
  }
}
