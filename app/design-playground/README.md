# Design playground

Run `npm run dev` and visit `/design-playground`. It uses the application's appearance control and does not load examination data or require Maria API.

Foundations reflects the current Mantine provider and existing styles. Components and Patterns are reserved for demonstrations of established production code. Experiments are isolated proposals, not approvals. When a proposal is approved, update the relevant design specification as needed, implement or extract the reusable production component, demonstrate that component or pattern here, and remove obsolete experiments. Do not change production screens as part of an unapproved experiment.

The route is registered only when React Router runs in development mode. Production builds exclude the route and its modules. The playground shares the application's appearance preference and content container.
