# Repository Guidance

## Scope

- This is the `elviirse/Web-Development-S2026` GitHub repository on the `main` branch.
- It is a browser-based JavaScript exercise collection. Keep each exercise self-contained in its existing folder, with HTML loading its matching JavaScript as a module.
- Treat untracked exercise files and user changes as intentional. Inspect `git status` before changing files and do not discard unrelated work.

## Validation

- Run `npx eslint .` from the repository root after JavaScript changes.
- `npm test` is only the package placeholder and currently exits with an error; do not treat it as a working test suite.
- There is no build or application server. Open the relevant HTML file in a browser for manual behavior checks.

## Style

- Use two-space indentation, LF endings, trimmed trailing whitespace, and a final newline.
- Follow the existing Prettier settings: semicolons, single quotes, no bracket spacing, and ES5 trailing commas.
- Preserve the simple HTML/JavaScript structure and avoid introducing dependencies or abstractions unless the exercise requires them.

## GitHub Workflow

- Keep commits and pull requests focused on the exercise or maintenance task being changed.
- Review the diff and `git status` before committing. Do not commit, push, or alter history unless the user explicitly requests it.
- Do not add generated files, dependency lockfile churn, or repository-wide refactors for a single exercise.
