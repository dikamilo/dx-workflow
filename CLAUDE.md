# dx — maintainer orientation

This repo authors the `dx-` skill set. `DESIGN.md` is the source of truth for behavior; this file orients anyone working **on** the skills. (It is not installed with the skills — each skill ships standalone via skills.sh. Target projects get only the managed Workflow Practices block from `dx-init`; the never-auto-rollback principle lives in the skills themselves.)

## Layout

```
skills/
├── dx-references/        # loader (user-invocable:false) + references/*.md (shared docs)
└── dx-<skill>/SKILL.md   # one directory per skill
DESIGN.md                 # the design spec — authority
package.json              # install-skills / list-skills scripts (npx skills)
```

## Authoring rules (the house style)

- **Frontmatter.** `name: dx-<x>`. User-invoked skills set `disable-model-invocation: true` and get a terse human-facing description (no trigger lists → zero context load). The two model-invoked skills — `dx-diagnose`, `dx-domain` — omit that flag and keep rich trigger phrasing. The utility skills other skills call by name — `dx-new`, `dx-archive`, `dx-lesson`, `dx-standards-update` — also omit it but keep terse human-facing descriptions (no trigger lists). `dx-references` uses `user-invocable: false` (hidden from the `/` menu, still model-reachable).
- **Body.** Short and principle-first. Leading words that recruit pretrained concepts (*tight*, *red-capable*, *tracer bullet*, *deep module*). Apply the no-op test: delete any sentence the model already obeys. Multi-step skills carry a `Done when` completion criterion.
- **Shared references** are pulled by invoking `dx-references` with a topic — never deep-link another skill's files. Add a reference to `dx-references/references/` only when ≥2 skills use it; otherwise collocate it inside its one skill.
- **Anti-ceremony.** Markdown only — no HTML, no sidecar `*.yml` state. No auto-chain: print the next command and stop. Derive, don't maintain — lists from `ls`, status from frontmatter, effort progress from child changes.

## Keep docs in sync

Adding, removing, or significantly changing a skill (behavior, invocation, reads/writes, `Next:` output) is not
done until `docs/` reflects it — update `docs/reference/skills.md` and any tutorial/explanation page that
names the skill, in the same change. A new capability also gets a tutorial; a new workflow idea also gets an
explanation page. Use the documentation skill for all of it. A skill diff without a matching docs diff is incomplete.

Adding or removing a skill directory under `skills/` also means adding or removing its entry in
`skills.sh.json` (under the right `groupings` entry, or `notGrouped` if none fits), in the same change.

Run `npm run lint:skills` after any edit under `skills/dx-*` — it's the same check CI's gate job runs, so catch it locally before opening the PR.

## Versioning

Any PR touching `skills/**` must carry a changeset per change/slice it contains — run `npx changeset` before opening the PR (pick the bump type, write a one-line summary; it drops a file under `.changeset/`). Changes to `context/`, `docs/`, `DESIGN.md`, or other non-`skills/` paths don't need one.

**One PR, multiple slices.** CI's gate job only checks that *some* `.changeset/*.md` exists, not that every slice is covered — on a multi-change branch it's satisfied the moment the first slice adds one, even if a later slice then touches `skills/**` uncovered. Before opening the PR, walk every child change (`context/changes/`, `context/archive/<date>-*/`) individually and confirm each one whose diff touches `skills/**` is described in its own changeset.

Merging to `main` runs the release job, which opens/updates a "Version Packages" PR bumping `package.json` and generating `CHANGELOG.md`; merging that PR is the actual version release. Turning the gate job into a required branch-protection check is a manual follow-up in GitHub Settings, not something this workflow configures.

**Skill version stamping.** The release flow runs `npm run release:version` (`changeset version` + `scripts/stamp-skill-versions.mjs`), so the Version Packages PR restamps every skill's `metadata.version` to the new version and the tag lands on a commit that already carries it. Never hand-edit `metadata.version`. A new skill directory needs `npm run stamp:skills` once (`lint-skills` enforces a match with `package.json`). The `check-changeset` gate skips same-repo `changeset-release/*` branches, because that PR restamps `skills/**` without adding a changeset.

See `DESIGN.md` §4 for the two-level model (effort ⊃ change) and the full skill lifecycle/entry shapes.

<!-- dx:workflow:start -->
## Workflow Practices

This project uses the dx- SDLC framework; workflow state lives under `context/`.
These defaults are yours to edit. Put rules specific to this project in your own section outside this dx block (e.g. `## Project practices`).

- **Turn corrections into durable rules.** When the user corrects you, record it where it will be read next time: an amendment to a rule here goes here, in place; a new agent rule for this project goes in your own section outside the dx block; a rule about code goes to `/dx-standards-update`; a one-off warning or decision goes to `/dx-lesson`.
- **Fix bugs end to end.** Given a bug report, failing test or failing pipeline, reproduce and fix it with `/dx-diagnose` without asking how. Ask only when the expected behavior itself is unclear.
- **Don't ship a hack silently.** If a fix works but is a workaround, say so and offer the clean redo, using what you now know about the problem.
- **Run independent work in parallel sessions.** Context-only skills (research, frame, plan, review, brainstorm, discover) can run beside `/dx-implement` in the main checkout; a session that edits code beside another needs its own worktree under `.worktrees/`.
- **Keep the main context clean.** Push broad searches, log reading and transcript reading to subagents and keep only their conclusions. Split independent questions across parallel subagents, and have a separate subagent check non-trivial conclusions.
- **Package repeated procedures.** When a multi-step manual procedure comes up a second time, propose a project skill (on Claude Code: `.claude/skills/`, committed) instead of re-deriving it.
- **Set every subagent's model and effort by tier**, through your harness's subagent model/effort settings (on Claude Code: the Agent tool's `model` and `effort`). A mixed task takes its heaviest tier.

| Tier | Work | Model | Effort |
| --- | --- | --- | --- |
| Decision-shaping | The output shapes a decision: an open question, comparing approaches, designing a module or plan | Opus | high |
| Implement & verify | Changing code to a known goal, or checking that a change does what its plan says | Sonnet | high |
| Mechanical | Fully specified up front, no judgment calls left | Haiku | medium |
<!-- dx:workflow:end -->
