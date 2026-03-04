<!-- GitHub Copilot reads this file automatically. -->
<!-- All agentic AI instructions are defined below. -->
<!-- If switching to another AI provider, create the appropriate file and copy these instructions: -->
<!--   Claude (Anthropic VS Code): .claude/instructions.md -->
<!--   Claude Code (terminal):     CLAUDE.md -->
<!--   Cursor:                     .cursorrules -->
<!--   Windsurf:                   .windsurfrules -->

## QQ Prefix Convention

If a paragraph, line, or item is preceded by **QQ**, it means:

- **Do NOT code it** — only discuss, answer, or advise.
- QQ items are questions or discussion points, not implementation requests.
- Respond conversationally with options, recommendations, or explanations.

## Post-Work Discussion

After completing all code changes, **always** provide a brief discussion of each numbered item from the user's prompt. For each item:
- Summarize what was done (or, for QQ items, the advice given).
- Note what the user should test in the UI, if applicable. (write this under each item as a sub-bullet point)

## Push Workflow

When I say **push**, follow these steps in order before pushing:

1. **Build** — Run `npm run build` and fix any errors before proceeding.
2. **Unit tests** — Run `npm test` and fix any failures.
3. **E2E tests** — Run `npx playwright test` and fix any failures.
4. **Commit** — Stage all changes and commit with a clear, human-readable message summarizing the changes.
5. **Push** — Push to the current branch.

## Merge to Main

When I say **merge to main**, follow these steps:

1. `git checkout main`
2. `git merge --squash dev`
3. `git commit -m "<clear summary of changes>"`
4. `git push origin main`
5. `git checkout dev` — switch back to dev so I can continue working.

## Reload Guidance

After making changes, tell me whether a **browser reload is needed** to see them:

- **No reload needed** — Changes to JSX/TSX component rendering, CSS class changes, and style tweaks are picked up by Hot Module Replacement (HMR).
- **Reload needed** — Changes to data files (e.g. `data/notes.ts`), module-level constants, config files, or anything imported and captured at module evaluation time require a full page reload.
