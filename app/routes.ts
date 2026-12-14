import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [
	index("home/routes/home.tsx"),
	route("examination", "examination/routes/session.tsx", [
		index("examination/routes/select.tsx"),
		route("preparation", "examination/routes/preparation.tsx"),
	]),
	route("commandments", "commandments/routes/list.tsx"),
	route("commandments/:number", "commandments/routes/detail.tsx"),
] satisfies RouteConfig;
