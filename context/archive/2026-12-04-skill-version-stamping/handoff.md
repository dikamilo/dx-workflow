# Handoff — skill-version-stamping

## Phase 1 (implementer)
- `stamp-skill-versions.mjs` and lint check 6 each parse frontmatter on their own. Lint doesn't reuse `parseFrontmatter`, because that flat parser can't see a nested `metadata:` block. The plan accepts this duplication.
- Both match `metadata:` only as an exact top-level line, with trailing whitespace tolerated. An inline `metadata: {version: …}` is treated as having no block. No skill uses that form.
- Lint check 6 only accepts an indented `version:` in the contiguous indented block right after `metadata:`.
- The stamp script keeps CRLF and changes nothing on a second run (`0 changed`). A file with no frontmatter exits 1 with a FAIL message.

## Phase 1 (verifier)
- Rows 1.1–1.4 pass. The verifier checked: the diff is exactly 2 frontmatter lines per skill, the script changes nothing on a second run, and lint fails as expected for both a mismatched and a missing version.
- Minor, not acted on: lint finds the closing `---` with an exact match (`indexOf("---", 1)`), so a CRLF skill file would report a missing version. The existing checks already assume LF.

## Phase 2 (implementer)
- `ci.yml` gate skip: the head ref and repos are passed through `env:`, never interpolated into the shell, which prevents script injection from branch names. The skip needs **both** `HEAD_REPO == BASE_REPO` and the `changeset-release/*` prefix, so a fork branch with that name is still gated (the coordinator caught this). If the head repo was deleted, `HEAD_REPO` is empty and the gate runs, which is the safe default.
- The `lint-skills` job is unchanged and still runs on the Version Packages PR.

## Phase 2 (verifier)
- Rows 2.1–2.3 pass. The trial release in a throwaway worktree printed `Stamped 21 skill(s) with version 1.7.1`, `package.json` reached 1.7.1, no `"1.7.0"` was left, a CHANGELOG 1.7.1 entry was written, and lint passed. The worktree was removed afterwards.
- Earlier issue, out of scope: `${{ github.base_ref }}` is still interpolated in the gate's `run:`. It is low risk, because maintainers control the base branch.
