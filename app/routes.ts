import { index, type RouteConfig, route } from '@react-router/dev/routes'
import {
  examinationRouteId,
  examinationWorkspacePattern,
  examinationWorkspaceRouteId
} from './examination/routes/route-ids'

export default [
  index('home/routes/home.tsx'),
  route(
    'examination',
    'examination/routes/examination-layout.tsx',
    { id: examinationRouteId },
    [
      index('examination/routes/select/select.tsx'),
      route('preparation', 'examination/routes/preparation/preparation.tsx'),
      route(
        examinationWorkspacePattern,
        'examination/routes/overview/overview.tsx',
        {
          id: examinationWorkspaceRouteId
        }
      )
    ]
  )
] satisfies RouteConfig
