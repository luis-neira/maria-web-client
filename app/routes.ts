import { index, type RouteConfig, route } from "@react-router/dev/routes";
import {
	examinationRouteId,
	examinationWorkspacePattern,
	examinationWorkspaceRouteId,
} from "./examination/route-ids";

export default [
	index("home/routes/home.tsx"),
	route(
		"examination",
		"examination/routes/session.tsx",
		{ id: examinationRouteId },
		[
			index("examination/routes/select.tsx"),
			route("preparation", "examination/routes/preparation.tsx"),
			route(examinationWorkspacePattern, "examination/routes/overview.tsx", {
				id: examinationWorkspaceRouteId,
			}),
		],
	),
] satisfies RouteConfig;
