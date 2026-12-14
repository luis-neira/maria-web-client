# Coding standards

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
