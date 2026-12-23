configured in `~/Library/Application Support/Claude/claude_desktop_config.json` (desktop) and `~/.claude.json` (CLI)

`dist/` is built from `omnifocus-fork`, the long-lived branch for local changes. `main` tracks upstream.
If you switch branches, run `npm run build` again.

## Commits to PR upstream

The maintainer has been quiet since May 2026, so these wait until #3 gets a response. The commits stack on each
other; send them in this order, one PR at a time.

- [#3](https://github.com/IllyaStarikov/omnifocus-mcp/pull/3) (open): `9128eff` tool annotations
- `1024fa1` completedAfter/completedBefore filters, and rejecting invalid filter dates. Applies cleanly to upstream.
- `8c0b1f4` bug fix: available/remaining filters dropped next, due-soon and overdue tasks. Applies cleanly to
  upstream; leave out its `DIST.md`, which is a fork-only note.
- `0f68c0c` folderId/folderName filters. Conflicts in tests unless `1024fa1` lands first.
- `21ab859` compact mode for list_tasks and get_project_tasks. Conflicts unless #3 and `0f68c0c` land first.
