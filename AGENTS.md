## Agent skills

Do not use the global `query-mantine-v7` skill in this repository. Use documentation for the installed Mantine version instead.

### Issue tracker

Issues and specs live in GitHub Issues for `luis-neira/maria-web-client`. Read `docs/agents/issue-tracker.md` when working with tickets.

### Triage labels

Read `docs/agents/triage-labels.md` when interpreting or applying a triage state.

### Domain docs

This repo uses a single-context layout. Read `docs/agents/domain.md` when exploring or updating the domain model.

## Commits

Every commit message follows [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/#specification): `<type>[(scope)][!]: <description>`, then an optional body and footers, each block separated by a blank line. This applies to new commits, amends, rewords, squash commits, and PR titles. Git's default merge messages stay as they are.

- **Type**: one of `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **Scope**: optional. A lowercase kebab-case noun for the one part of the codebase changed: a resource name (`commandments`, `offenses`, `church-precepts`, `commandment-questions`, `church-precept-questions`) where one fits, otherwise an area such as `db`. Omit it when the change spans several parts.
- **Description**: imperative, starting lowercase (proper nouns, `GLOSSARY.md` terms and acronyms keep their capitals), no trailing period. The whole first line is at most 72 characters.
- **Breaking change**: one that forces API clients or deployers to act, such as removing or renaming a route, response field or required environment variable. Mark it with both `!` and a `BREAKING CHANGE: <what has to change>` footer.
- **Issue**: add `Refs #N`, or `Closes #N` when the commit finishes the issue. Use only a known issue number.
- **Revert**: `revert: <original description>` with a `Refs: <sha>` footer, replacing Git's default message.
- **One type per commit**: split mixed changes where practical. Tests and docs for a feature or fix belong in its `feat` or `fix` commit.
