import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("commandments", "routes/commandments.tsx"),
  route("commandments/:number", "routes/commandment.tsx"),
] satisfies RouteConfig;
