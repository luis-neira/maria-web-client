# Coding standards

## React

- Call the Skill tool with `react-standards` when creating or updating React components or hooks, or changing React UI behavior.

## Client and server state

- Classify state by ownership using the definitions in [GLOSSARY.md](./GLOSSARY.md). A server-data snapshot remains server state when held by the client.
- Manage each server record through one authoritative client-side representation. Derive views from it rather than copying records into component state, reducers, or context.
- Allow intentional working copies, such as edit drafts, as client state. Keep them distinct from the server snapshot and define how saving, failures, and conflicts are handled.
- For each server-data flow, define its freshness and refresh behavior. Treat received data as a snapshot that can become stale.
- When a refresh fails, retain the last successful snapshot and communicate the failure when that data remains safe and useful. Discard it when the use case requires current data.
- Prevent an older response from overwriting the result of a newer request.
- Distinguish loading, successful empty results, and failures when they require different user experiences.
- Avoid sending private examination choices in public-content requests when choice-independent retrieval can serve the same purpose.
- Use a data-management approach that satisfies these rules. React Router loaders and dedicated server-state libraries are both options.

## Styling

- Typography (font family, font size, font weight, font style, line height, letter spacing and text transform) comes from the Mantine theme only. Screens do not set typography with Mantine style props such as `fw`, `fz`, `fs`, `lh` or `tt`. CSS Modules may hold layout, spacing, borders and color.

- Prefer Mantine component-specific props for supported variants, sizes, colors, and similar options. Use style props for a few individual properties; consider a stylesheet when more than three or four are needed.
- Use CSS modules for more extensive component-specific styles. Apply classes to component roots with `className` and to inner elements with the Mantine Styles API `classNames` when needed.
- Name local CSS module classes in camelCase so they can be accessed with dot notation.
- Use existing Mantine and application theme values where appropriate. Keep CSS global when browser-wide behavior requires it, such as view-transition pseudo-elements and reduced-motion rules.
