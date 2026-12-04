# Plan: Stamp the released version into every skill's frontmatter

## Approach
Each `skills/dx-*/SKILL.md` gets a `metadata.version: "<x.y.z>"` field equal to `package.json`'s version. It's one version for the whole set. A dependency-free `scripts/stamp-skill-versions.mjs` writes the field, and it changes nothing when run twice. It runs inside the changesets version step: `release.yml` calls `npm run release:version` (`changeset version && node scripts/stamp-skill-versions.mjs`). The stamped files therefore land in the "Version Packages" PR, and `changeset tag` tags a commit that already contains the version. Nothing is committed after the tag.

Two guards keep this honest:
- `lint-skills.mjs` fails when a skill has no `metadata.version` or it doesn't match `package.json`.
- The `check-changeset` CI job skips the bot's `changeset-release/*` branch. That PR will now touch `skills/**` while only deleting changesets.

`v1.7.0` is left untouched. This PR stamps `1.7.0` so `main` passes lint, and it carries a **patch** changeset, so `v1.7.1` is the first release whose skills show their version.

Reuse from: `context/archive/2026-07-27-setup-changesets-skill-versioning/plan.md`. It set up the gate and release jobs this change extends, including the `privatePackages` config that makes tagging work.

## Assumptions
> Decisions the agent took itself rather than asking. Redirect any at review.
- **`metadata.version`, not a top-level `version:`.** The Agent Skills spec reserves `metadata` for extra string properties. The value is quoted, so YAML keeps it a string.
- **The field sits last in the frontmatter**, just before the closing `---`, so existing keys and diffs stay untouched.
- **The exemption is required, not optional.** CI does run on the Version Packages PR: PR #31 (`changeset-release/main`, author `app/github-actions`) ran both `check-changeset` and `lint-skills`. Once that PR stamps `skills/**`, the gate would fail without the skip. Lint still runs on it and must pass, because the stamp matches the bumped `package.json`.
- **The version check lives in `lint-skills.mjs`** rather than in a `--check` flag on the stamp script. CI and CLAUDE.md already name that single gate. Each script parses the frontmatter in a few lines of its own, and that small duplication is accepted.
- **Script names.**
  - `stamp:skills` runs the stamp alone, for authors who add a skill.
  - `release:version` is the chained command for CI.
  - Neither is named `version`, which is an npm lifecycle hook.
- **Docs scope.** Users get an "Installed version" note in the README's `## Update` section. Contributors get a line in the README's `## Contributing` and in CLAUDE.md's `## Versioning`. `docs/reference/skills.md` is not changed: no skill's behavior, invocation or `Next:` output changes.
- **Version semantics.** The field means "built from release X or later". An install from `main` between releases shows the last released version. This is documented rather than solved with pre-release stamps.

## Standards to apply
> Matched from context/standards/ by domain + topic.
- [ ] `global/scripts.md`: the stamp script is `.mjs` (ESM Node) with no dependencies.
- [ ] `global/skill-authoring.md` (use `skill-creator` to modify a skill): **deviation, stated on purpose.** Adding `metadata.version` is a mechanical frontmatter stamp written by a script. It changes no behavior and no trigger, so `skill-creator` isn't used.
- [ ] `global/skill-authoring.md` (derive, don't maintain): the version is written by a script at release time and enforced by lint, never hand-maintained.

## Priors & gotchas
> None matched in `foundation/lessons.md`.

## Phases

### Phase 1: Stamp script + lint guard (tracer)
Depends on: none

This phase delivers, end to end:
- `scripts/stamp-skill-versions.mjs` reads `package.json`'s version and, for each `skills/dx-*/SKILL.md`, replaces an existing `  version:` line under `metadata:`. If `metadata:` exists without one, it adds the line under `metadata:`. Otherwise it appends `metadata:\n  version: "<v>"` before the closing `---`.
- A `stamp:skills` npm script runs it.
- All 21 skills are stamped with `"1.7.0"`.
- `lint-skills.mjs` gains a check that every skill has `metadata.version` equal to `package.json`'s version. On failure it names the skill and tells you to run `npm run stamp:skills`.

Happy path: lint passes after the stamp. Negative test: hand-edit one skill's version and lint fails, naming it.

Tests: `npm run lint:skills`. The repo has no unit-test harness, and none is added here.

### Phase 2: Release wiring + CI exemption
Depends on: 1

- `package.json` gains `release:version` = `changeset version && node scripts/stamp-skill-versions.mjs`.
- `release.yml` sets `version: npm run release:version`.
- In `ci.yml`, the `check-changeset` step exits OK early when `github.head_ref` starts with `changeset-release/`.

Verify with a dry run in a scratch git worktree:
1. Add a throwaway patch changeset.
2. Run `npm run release:version`.
3. Check that `package.json` reads `1.7.1`, every `SKILL.md` reads `"1.7.1"`, and lint passes.
4. Remove the worktree. Nothing in the main checkout is touched.

Tests: the dry run above, plus `npm run lint:skills`.

### Phase 3: Docs + changeset
Depends on: 2

- **README `## Update`:** a short "Installed version" note. Each installed `SKILL.md` carries `metadata.version` in its frontmatter, and an install from a branch between releases shows the last released version.
- **README `## Contributing`:** a new skill must be stamped with `npm run stamp:skills`; lint enforces this.
- **CLAUDE.md `## Versioning`:**
  - versions are stamped automatically in the Version Packages PR, so never edit `metadata.version` by hand;
  - a new skill gets `npm run stamp:skills`;
  - the gate skips `changeset-release/*`.
- **A patch changeset** saying skills now record their release version in `metadata.version`. Under the CLAUDE.md rule, it covers this change's `skills/**` diff.

Tests: `npm run lint:skills` on the full tree, and `npx changeset status` shows a patch bump.

## Progress
> `- [ ]` pending, `- [x]` done. Append ` — <short-sha>` when a step lands in a commit.

### Phase 1: Stamp script + lint guard (tracer)
#### Automated
- [x] 1.1 `scripts/stamp-skill-versions.mjs` added; `stamp:skills` npm script added — 6ff8164
- [x] 1.2 All 21 `SKILL.md` stamped `metadata.version: "1.7.0"`; a second run of the script leaves no diff — 6ff8164
- [x] 1.3 `lint-skills.mjs` checks for a missing or mismatched `metadata.version`; `npm run lint:skills` passes — 6ff8164
- [x] 1.4 Negative: a hand-edited version on one skill makes `npm run lint:skills` fail, naming that skill (edit reverted afterwards) — 6ff8164

### Phase 2: Release wiring + CI exemption
#### Automated
- [x] 2.1 `release:version` npm script added; `release.yml` `version:` points at it — b70ecfc
- [x] 2.2 `ci.yml` `check-changeset` exits early for `changeset-release/*` head branches — b70ecfc
#### Manual
- [x] 2.3 (agent-runnable) Dry run in a scratch worktree with a throwaway patch changeset: `package.json` reads `1.7.1`, all `SKILL.md` files read `"1.7.1"`, and lint passes; worktree removed — b70ecfc

### Phase 3: Docs + changeset
#### Automated
- [x] 3.1 README `## Update` "Installed version" note and `## Contributing` stamp line added — 289f049
- [x] 3.2 CLAUDE.md `## Versioning` updated (automatic stamping, `stamp:skills` for new skills, gate exemption) — 289f049
- [x] 3.3 Patch changeset added; `npx changeset status` shows a patch bump — 289f049
- [x] 3.4 Full `npm run lint:skills` passes — 289f049
#### Manual
- [x] 3.5 (user-only) After merge, the Version Packages PR bumps to `1.7.1` with every `SKILL.md` restamped, its CI passes (gate skipped, lint green), and the merged release tags `v1.7.1` — ticked on say-so (user accepted the 2.3 trial release as evidence; real release confirmed post-merge)
