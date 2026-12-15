## Agent skills

Do not use the global `query-mantine-v7` skill in this repository. Use documentation for the installed Mantine version instead.

### React Router

When configuring routes or working with React Router features, call the Skill tool with `react-router`. Identify the application mode, read the matching skill reference, and consult the documentation for the installed version.

## Coding style

Follow `CODING_STANDARDS.md` when adding or changing code.

## Testing

Follow [TESTING-STANDARDS.md](TESTING-STANDARDS.md) when writing or changing tests.

Every test file must organize its tests inside one or more `describe()` blocks. Name each block for the public behavior or component under test. Call the Skill tool with `vitest` and read its `references/core-describe.md` file when using `describe()`.

Do not place `test()` or its alias `it()` at the top level. Call the Skill tool with `vitest` and read its `references/core-test-api.md` file when using `test()` or `it()`.

When writing, reviewing, or refactoring tests for React components or hooks, call the Skill tool with `react-testing-library` and read the relevant files in its `references/` directory.
