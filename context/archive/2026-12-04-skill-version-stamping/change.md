---
change_id: skill-version-stamping
title: Stamp the released version into every skill's frontmatter
type: feature
effort: null
slice: null
status: archived
created: 2026-12-04
updated: 2026-12-04
archived_at: 2026-12-04
---

## Notes
Problem: releases are tagged on GitHub (`v1.x.y`), but the installed skills carry no version, so a user can't tell which release a harness has.

Proposed approach (from the session that created this change):

- **Field.** `metadata.version: "<x.y.z>"` in each `skills/dx-*/SKILL.md`. This is the Agent Skills spec's string map for extra properties; it is preferred over a top-level `version:`. One version for all skills, equal to `package.json`.
- **When it is written.** During the changesets version step, not after tagging. `release.yml` runs `npm run release:version` (`changeset version && node scripts/stamp-skill-versions.mjs`), so the stamped files go into the "Version Packages" PR. `changeset tag` then tags a commit that already contains the version. No bot push to `main`, and no workflow loop.
- **Stamp script.** `scripts/stamp-skill-versions.mjs`: no dependencies, idempotent, and it inserts or replaces `metadata.version` inside the frontmatter.
- **Guardrails.**
  - `lint-skills.mjs` fails when a `SKILL.md` has no `metadata.version` or the value doesn't match `package.json`.
  - The `check-changeset` CI job skips head branch `changeset-release/*`, because the Version Packages PR touches `skills/**` but only deletes changesets.
- **First stamped release is `1.7.1`.** Do not regenerate or move `v1.7.0`: it is published, and moving it rewrites a release users may already have installed or pinned. The implementation PR stamps the current `1.7.0` into all skills so lint passes on `main`, and adds a **patch** changeset. The Version Packages PR then bumps to `1.7.1` and restamps every skill. `v1.7.1` is the first tag whose skills carry their version.
- **Docs.**
  - Update the CLAUDE.md "Versioning" section.
  - Update the docs page on updating skills to say where the installed version is.
  - Document that an install from `main` between releases reads "built from release X or later".

Prior art: `context/archive/2026-07-27-setup-changesets-skill-versioning/` (the effort that set up changesets).
