import {
  index,
  layout,
  prefix,
  type RouteConfig,
  route
} from '@react-router/dev/routes'
import {
  examinationRouteId,
  examinationWorkspaceRouteId
} from './examination/routes/route-ids'

export default [
  ...(process.env.NODE_ENV === 'development'
    ? [route('design-playground', 'design-playground/playground.tsx')]
    : []),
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
        'examination',
        'examination/routes/overview/overview.tsx',
        { id: examinationWorkspaceRouteId },
        [
          index('examination/routes/overview/examination-list.tsx'),
          ...prefix(':examination', [
            index('examination/routes/overview/section-list.tsx'),
            route(':section', 'examination/routes/overview/section-reader.tsx')
          ])
        ]
      )
    ]
  )
] satisfies RouteConfig
