export const examinationRouteId = "examination/routes/examination-layout";

export const examinationWorkspaceRouteId = "examination/routes/overview";

export const examinationWorkspacePattern = "overview/:examination?/:section?";

export const examinationWorkspacePath =
	`/examination/${examinationWorkspacePattern}` as const;
