export const examinationRouteId = 'examination/routes/examination-layout'

export const examinationWorkspaceRouteId = 'examination/routes/overview'

export const examinationWorkspacePattern = 'examination/:examination?/:section?'

export const examinationWorkspacePath =
  `/${examinationWorkspacePattern}` as const
