# GitHub Issues

Use `gh` for `luis-neira/maria-web-client`. Pass `--repo luis-neira/maria-web-client` when issuing a command from outside the clone or when the default target is ambiguous.

- Publish a spec or ticket with `gh issue create --title "<title>" --body-file <file>`.
- Fetch a ticket with `gh issue view <number> --json number,title,body,labels,comments,author,createdAt,updatedAt`.
- List tickets with `gh issue list`. Use `--state` and `--label` to narrow the results.
- Add a sub-issue with `gh issue create --parent <parent>` or `gh issue edit <parent> --add-sub-issue <child>`. If sub-issues are unavailable, add `Part of #<parent>` to the child body.
- Use native dependencies to record blockers. Run `gh issue create --blocked-by <number>` or `gh issue edit <child> --add-blocked-by <blocker>`. If dependencies are unavailable, record `Blocked by: #<number>` in the child body.
- Count open blockers with `gh api repos/luis-neira/maria-web-client/issues/<number> --jq .issue_dependencies_summary.blocked_by`. A ticket is unblocked when every blocker is closed.
- Apply or remove labels with `gh issue edit <number> --add-label "<label>"` or `--remove-label "<label>"`.
- Post a comment with `gh issue comment <number> --body-file <file>`. When closing a ticket with an explanation, post the comment first, then run `gh issue close <number>`.

## Pull request triage

**PRs as a request surface: no.**

If this flag is set to `yes`, include open PRs from authors outside the owner, member, and collaborator roles in triage. Use `gh pr view <number>` and `gh pr view <number> --comments` to read the PR, and `gh pr diff <number>` to inspect the changes. Use `gh pr comment`, `gh pr edit`, and `gh pr close` for updates. Resolve a bare number with `gh pr view` first, then `gh issue view` if it identifies no PR.

## Wayfinder

- Create the map as an issue labeled `wayfinder:map`. Link tickets as its sub-issues. If sub-issues are unavailable, list the tickets in a task list on the map and put `Part of #<map>` in each ticket.
- Label each ticket with its type. Use `wayfinder:research`, `wayfinder:prototype`, `wayfinder:grilling`, or `wayfinder:task`.
- Pick the first open, unassigned ticket in map order whose blockers are closed. Claim it with `gh issue edit <number> --add-assignee @me` before making other updates.
- Post the outcome on the ticket, close it, and add a summary and link to the map's Decisions-so-far section.
