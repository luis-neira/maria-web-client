import {
  index,
  layout,
  type RouteConfig,
  route
} from '@react-router/dev/routes'
import {
  examinationRouteId,
  examinationWorkspacePattern,
  examinationWorkspaceRouteId
} from './examination/routes/route-ids'

export default [
  index('home/routes/home.tsx'),
  layout(
    'examination/routes/examination-layout.tsx',
    { id: examinationRouteId },
    [
      route('state-of-life', 'examination/routes/select/select.tsx'),
      route('preparation', 'examination/routes/preparation/preparation.tsx'),
      route(
        'examination/reflections',
        'examination/routes/reflections/reflections.tsx'
      ),
      route(
        'examination/conclusion',
        'examination/routes/conclusion/conclusion.tsx'
      ),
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
