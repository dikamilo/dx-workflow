# Plan: Migrate field-tested working practices into the dx skills and the dx-init managed block

## Approach
The rules are split as `frame.md` settled.

**Always-loaded rules.** Rules 2, 3, 4, 5, 6a, 11 and 12 become the default **Workflow Practices**: short one-liners plus the subagent tier table. The defaults live in one asset, `skills/dx-init/assets/workflow-practices.md`, which `dx-init` writes inside the existing `dx:workflow` block. The defaults are collocated because only `dx-init` reads them.

**Fresh init.** A fresh `/dx-init` interviews for the model table, one tier at a time (model and effort), recommending the Claude Code mapping.

**Re-runs.** A re-run no longer replaces the block. It compares each default rule *by meaning* against what the block holds, prints a drift table, and writes only what the user says yes to.

**Skill rules.** These go into the skills that run them:
- **`progress-format` (shared by `dx-plan`, `dx-implement` and `dx-tdd`):** `(user-only)` rows sit only in the final phase (rule 7), and agent UI checks are headless smoke checks (rule 10, without the stack).
- **`dx-plan`:** gains a revise mode for an existing plan (the landing point for rule 1).
- **`dx-implement`:**
  - stops and routes to `/dx-plan` when a phase goes sideways (rule 1);
  - adds a separate verifier subagent in auto mode (rule 6b);
  - hands the running app over from the main checkout (rule 8);
  - turns Finish's "moved" check into an ancestry check, which makes rule 8's carve-out unnecessary.

`DESIGN.md` and `docs/` follow in the last phase.

Reuse from: `context/archive/2026-10-07-skill-auto-worktrees/plan.md`, which covers the managed-block targeting rule (`AGENTS.md` vs `CLAUDE.md`), sandbox verification of `dx-init` in a temp repo, and the docs list for `dx-implement`/`dx-init`.

## Assumptions
> Decisions the agent took itself rather than asking. Redirect any at review.

**The block (`dx-init`)**
- **Defaults asset.** The defaults live in `skills/dx-init/assets/workflow-practices.md` and are the single source for both writing and comparing. They're not a `dx-references` topic, since only one skill uses them.
- **Block markers.** The markers stay `<!-- dx:workflow:start/end -->`. The block opens with a `## Workflow Practices` heading, then the existing pointer line, then one line saying the defaults are editable and that project-specific rules go in the project's own section outside the block.
- **Project's own section.** `dx-init` doesn't create it. Rule 2's wording names it as "your own section outside the dx block (e.g. `## Project practices`)". The agent creates it on the first correction that needs it.
- **Comparison granularity.** Each default rule is a unit, and the model table is one unit. Possible verdicts: `match`, `reworded` (same meaning, not reported), `changed`, `missing`, `new default`. The model table is reported as `custom` when it differs, framed as information, not drift. Lines in the block that match no default are reported as `project addition, kept`, and never deleted.
- **How drift is resolved.** Drift is shown as one table followed by one question (adopt every default / keep all of mine / choose per row). "Per row" walks the rows one question each. Nothing is written without a yes.
- **The old one-line block.** It reads as every rule `missing` plus no model table, so it goes through the same path. The table interview runs whenever no model table exists.
- **Interview scope.** The interview names no harness or provider. It asks per tier, with the Claude Code value as the recommendation, and accepts any model string. There's no auto-detection (out of scope in the frame).
- **Harness-specific details stay generic.** Rule 11 says "a project skill (on Claude Code: `.claude/skills/`, committed)". Rule 12's wording is "your harness's subagent model/effort settings", with the Agent tool's `model`/`effort` given as the Claude Code example.

**Plan and implement rules**
- **Where rules 7 and 10 go.** They go in `progress-format`, not `dx-plan`, because the plan author and both implementers all load it. `dx-plan`'s existing Manual-row line stays as is.
- **Revise mode in `dx-plan`.** An existing `plan.md` is revised, not rewritten: landed rows are kept and never renumbered, pending phases are reworked, and new rows are added as new boxes (the `progress-format` rule). This is what rule 1 routes to.
- **Verifier subagent.**
  - It's a fresh `general-purpose` subagent per implementer return. It re-runs that phase's Automated rows (in the phase worktree for `(isolated)`, on the coordinator tree for `(integrated)`) plus its `(agent-runnable)` Manual rows, and reports evidence per row.
  - The coordinator ticks only rows with evidence, then commits and appends `handoff.md`. It no longer runs checks itself.
  - `--manual` and `dx-tdd` are unchanged, because the single session already verifies its own work.
  - The reason given is "it must run commands and see the project's instructions". The source project's claim that `Explore`/`Plan` skip `CLAUDE.md` is not asserted in the skill text, so it doesn't need verifying.
- **Handover from the main checkout.** At a `(user-only)` row in auto mode, the coordinator fast-forwards the work branch in the main checkout (`git merge --ff-only <work-branch>--wt`) and asks the user to run the app there. If that fails, it stops and says so.
- **Finish check.** Finish's guard becomes "the work branch can't fast-forward to the coordinator's HEAD" (an ancestry check), replacing "moved since the worktree was cut". A handover fast-forward then passes naturally, with no special case.

**Scope boundaries**
- **Model tiers in skill text.** No skill names a model tier at its spawn sites. The block rule covers every spawn, and repeating it would fail the no-op test.
- **`dx-diagnose`.** Not edited: its description already triggers on bug reports and failing tests. Rule 3 is a block one-liner pointing to it.

## Standards to apply
> Matched from context/standards/ by domain + topic. A checklist the implementer follows and `/dx-review implementation` verifies.
- [ ] `global/skill-authoring`: edit `dx-init`, `dx-plan`, `dx-implement` and the `progress-format` reference through `skill-creator`. Apply the no-op test to every added sentence, since the block's one-liners must each earn their always-on cost. Keep `Done when` current in `dx-init` (it gains the interview and reconcile outcomes). Shared content goes in `dx-references`, never duplicated. **Deviation:** no evals (see Priors), and verification is sandbox runs.

## Priors & gotchas
> From foundation/lessons.md: decisions already made and scar tissue not to relitigate.
- **Skills ship without evals (2026-07-28).** There's no harness, so behavior is checked by sandboxed subagent runs with scripted answers. These don't exercise a user who pushes back. That matters most here for the drift interview, so it gets one `(user-only)` live run at the end.
- **The `skill-auto-worktrees` plan took the rollback principle out of target projects.** Workflow Practices must not bring it back (out of scope in the frame).
- **Phase commits and Progress.** The coordinator's Progress edits live in the main checkout, and the SHA-recording edit stays uncommitted (`progress-format`). The rule 8 fast-forward must not be blocked by that dirty `context/` state. `--ff-only` refuses only when the incoming commits touch those same files, and then the agent stops and says so.

## Phases

### Phase 1: Default Workflow Practices written on a fresh init (tracer)
Depends on: none
- Author `skills/dx-init/assets/workflow-practices.md`: the block heading, pointer line, edit note, one-liners for rules 2, 3, 4, 5, 6a and 11, and the rule 12 tier table with Claude Code defaults.
- `skills/dx-init/SKILL.md`:
  - when the block is absent, run the per-tier model interview, then write the block from the asset with the chosen table;
  - when the block is present, leave it untouched for now (this phase's negative case; Phase 2 adds the comparison);
  - extend the status line and `Done when` to match.

Tests: none for skill behavior (no harness); sandbox runs below.

### Phase 2: Re-run compares Workflow Practices by meaning
Depends on: 1
`skills/dx-init/SKILL.md`: when the block is present, compare it against the asset per unit. Print the drift table (`changed` / `missing` / `new default` / `custom` table / `project addition, kept`; `reworded` stays silent) and ask one question (adopt all / keep all / per row). Write only accepted rows. A missing model table triggers the Phase 1 interview. The old one-line block goes through this path. If everything matches, report it and write nothing.

Tests: none (no harness); sandbox runs below.

### Phase 3: Plan and implement follow the moved rules
Depends on: none
- **`skills/dx-references/references/progress-format.md`:**
  - `(user-only)` Manual rows only in the final phase; earlier phases carry Automated and `(agent-runnable)` rows;
  - agent UI checks are headless smoke checks (changed screens render without errors, dialogs open, each check once, no screenshot matrices); visual review is a final `(user-only)` row.
- **`skills/dx-plan/SKILL.md`:** revise mode when `plan.md` exists.
- **`skills/dx-implement/SKILL.md`:**
  - when a phase goes sideways (a wrong plan assumption, scope growth, fixes piling up), stop and point at `/dx-plan <change-id>` to revise instead of patching forward;
  - the auto-mode verifier subagent, with the coordinator ticking only on its evidence;
  - the `(user-only)` handover via `--ff-only` in the main checkout;
  - Finish's guard rewritten as an ancestry check.

Tests: none (no harness); sandbox runs below.

### Phase 4: Integration
Depends on: 1, 2, 3
Runs the group's `(integrated)` checks once on the merged tree.

### Phase 5: DESIGN.md, docs and changeset
Depends on: 4
- **`DESIGN.md`:**
  - §2 (line 48) and §12 (line 369): `dx-init` writes Workflow Practices, not a one-line pointer, and reconciles on re-run;
  - §13: zero context load now holds for skills, with the always-on block as the one stated exception;
  - §7.3: the verifier, the handover, the ancestry check and the final-phase `(user-only)` rule.
- **`docs/`:**
  - `reference/skills.md`: the `/dx-init`, `/dx-plan` and `/dx-implement` entries;
  - `reference/glossary.md`: a **Workflow Practices** entry;
  - `tutorials/initialize-a-project.md`: the model interview, the new block, and the re-run comparison (replacing "re-run replaces the block");
  - `explanation/worktree-isolation.md`: the verifier, the handover, and Finish;
  - `explanation/implement-vs-tdd.md` and `explanation/plan-and-slices.md`: `(user-only)` rows in the final phase, and smoke checks;
  - a **new** `explanation/workflow-practices.md`: what's always on and why, the skill-first split, the project's own section, and the comparison on re-run.
- `npx changeset`: one minor changeset.
- No skill directory is added, so `skills.sh.json` is unchanged.
- No `documentation` skill is installed in this session: write the docs by hand in the existing pages' voice.

User cases (`frame.md` 1–7): the repo's only test setup for skills is `npm run lint:skills`, which can't assert behavior, so no case gets a test task. Verification is the sandbox runs below. This is the gap, noted once.

## Progress
> `- [ ]` pending, `- [x]` done. Append ` — <short-sha>` when a step lands in a commit.

### Phase 1: Default Workflow Practices written on a fresh init (tracer)
#### Automated
- [x] 1.1 (isolated) `skills/dx-init/assets/workflow-practices.md` exists with rules 2, 3, 4, 5, 6a, 11 and the tier table; grep confirms no `playwright`, `i18n` or rollback text — 7848fe4
- [x] 1.2 (isolated) `npm run lint:skills` passes — 7848fe4
#### Manual
- [x] 1.3 (agent-runnable) Sandbox `/dx-init` in a fresh temp repo with scripted answers (accept the default for two tiers, enter a non-Claude model for one): the block holds the defaults and the chosen table, and the status line reports it — 7848fe4
- [x] 1.4 (agent-runnable) Sandbox `/dx-init` re-run on that repo: the block is byte-identical and there's no second block — 7848fe4

### Phase 2: Re-run compares Workflow Practices by meaning
#### Automated
- [x] 2.1 (isolated) `npm run lint:skills` passes — 91d55a9
#### Manual
- [x] 2.2 (agent-runnable) Sandbox re-run on a block with one rule reworded (same meaning), one rule's meaning changed, one rule deleted, a custom table and one added line: the drift table shows `changed`, `missing`, `custom` and `project addition, kept`, the reworded rule doesn't appear, and choosing "keep all" writes nothing — 91d55a9
- [x] 2.3 (agent-runnable) Sandbox re-run on today's one-line block: every rule is reported `missing` and the model interview runs; "adopt all" writes the full block once — 91d55a9
- [x] 2.4 (agent-runnable) Sandbox re-run on a block matching the defaults: reports a match, the file is byte-identical — 91d55a9

### Phase 3: Plan and implement follow the moved rules
#### Automated
- [x] 3.1 (isolated) `npm run lint:skills` passes — 66fd3ff
- [x] 3.2 (isolated) grep: `progress-format.md` states the final-phase `(user-only)` rule and the smoke-check rule; `dx-implement/SKILL.md` names the verifier subagent, `--ff-only` handover and ancestry Finish, and points at `/dx-plan` on a sideways phase; `dx-plan/SKILL.md` has revise mode — 66fd3ff
#### Manual
- [x] 3.3 (agent-runnable) Sandbox `/dx-plan` on a toy change with a UI flow: every `(user-only)` row lands in the final phase, and UI checks are smoke-level `(agent-runnable)` rows — 66fd3ff
- [x] 3.4 (agent-runnable) Sandbox `/dx-plan` re-run on a plan with ticked rows: landed rows are untouched and unrenumbered, and only pending phases change — 66fd3ff

### Phase 4: Integration
#### Automated
- [x] 4.1 (integrated) `npm run lint:skills` passes on the merged tree
- [x] 4.2 (integrated) Read-through of `dx-init`, `dx-plan`, `dx-implement` and `progress-format` together: the term **Workflow Practices** is used consistently, and no rule appears both in the asset and in a skill

### Phase 5: DESIGN.md, docs and changeset
#### Automated
- [x] 5.1 `npm run lint:skills` passes (full run) — b44f434
- [x] 5.2 grep: no remaining "one-line pointer" or "replaces the block in place" in `DESIGN.md` or `docs/`; `docs/explanation/workflow-practices.md` exists and `docs/README.md` links it; a `.changeset/*.md` names this change — b44f434
- [x] 5.5 Follow-up from the 5.3 live run: the dx-init model interview offers ≥2 options per tier and never fills a cell unasked; `npm run lint:skills` passes — 40140c9
#### Manual
- [x] 5.3 (user-only) Live `/dx-init` re-run in a real project with an edited block (e.g. the source project): push back during the drift question, and confirm that the report is right and nothing is written without a yes — ticked on say-so
- [x] 5.4 (user-only) Read the new Workflow Practices block and `docs/explanation/workflow-practices.md`, and confirm that each one-liner earns its always-on cost — ticked on say-so
