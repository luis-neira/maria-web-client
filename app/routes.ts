import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("commandments", "commandments/routes/list.tsx"),
	route("commandments/:number", "commandments/routes/detail.tsx"),
] satisfies RouteConfig;
