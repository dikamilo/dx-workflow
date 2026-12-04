# Handoff — migrate-working-practices

## Phase 1 (7848fe4)
- `skills/dx-init/assets/workflow-practices.md` is the block's **inner contents only**, with no markers. SKILL.md wraps it in `<!-- dx:workflow:start/end -->`, so Phase 2 compares the asset against the block's inner text directly.
- Rule 12 is a bold-lead list item followed by the table, not a `###` subheading. Every unit in the block has the same shape for per-unit comparison.
- The model interview does **not** load the `dx-references interview` topic. Its 2–4 options and adversarial pass are too heavy for a 3-question model pick.
- When a block is present, the skill leaves it byte-for-byte as is. The old one-line block also falls under this until Phase 2 adds the comparison.
- Earlier finding, not caused by this change: a fresh `/dx-init` sandbox run added `.gitkeep` to `standards/{frontend,backend,testing}`. SKILL.md says those "ship empty", but git doesn't track empty directories. Candidate for a lesson or a later fix.
- Evals were skipped per the plan's stated deviation; sandbox runs replaced them (1.3: the gpt-5/medium tier was recorded verbatim; 1.4: sha256 identical on re-run).

## Phase 3 (66fd3ff)
- **Verifier scope.** The verifier also covers an **integration phase**, which has no implementer. Without that, "the coordinator never runs checks" would contradict the integration-phase step.
- **Coordinator wording.** "Never works in the user's checkout" became "never *implements* in the user's checkout", because the handover, Finish and Progress edits all touch the main checkout.
- **Dev servers and ports.** That rule now rides in the verifier's brief, since the verifier starts servers.
- **Revise mode on a fully ticked plan** points at `/dx-new`, mirroring dx-implement's guard.
- **Open ambiguities in revise mode** (flagged by the sandbox agent, candidates for `/dx-review`):
  - **Partly ticked phase.** The sandbox froze the whole phase, leaving the pending row untouched.
  - **Renumbering.** Revise mode lets pending rows be renumbered; progress-format's "never renumber landed steps" only fits that when the two are read side by side.
  - **Reference loading.** Unclear whether conditional reference loading covers the whole change or only the delta.
  - **Output form.** The `Done when` code block shows only the `Plan written:` form.
  - **handoff.md** after a revise is unspecified.
- **Docs still stale (Phase 5):**
  - `docs/explanation/worktree-isolation.md:33` ("moved since the worktree was cut");
  - `docs/explanation/implement-vs-tdd.md:70` ("If reality contradicts the plan, it stops and asks").

## Phase 2 (91d55a9)
- **`new default` folded into `missing`.** The block carries no version, so "new since written", "never adopted" and "removed by the project" can't be told apart. A project that deliberately deleted a default gets asked again on each re-run. That's harmless, since it only asks.
- **Interview runs only when a missing table is *adopted*.** The plan said it runs "whenever no table exists". Under "keep all of mine" the interview would be pointless; 2.3 still holds.
- **`custom` table is information only.** It's never offered for replacement. To be re-interviewed, delete the table and re-run. Frame case 3 is read as covering rules only.
- **Units include the heading and preamble lines.** This lets the old one-line block's "adopt all" reproduce the asset exactly, with no special-case text.
- **Edits were made by hand, not through `skill-creator`.** This is under the plan's stated evals deviation; review may flag it against `global/skill-authoring`.

## Phase 4 (integration, no diff)
- On the merged tree (7a3d6f4), `lint:skills` passes.
- I read the merged skills together. **Workflow Practices** appears only in the dx-init skill and its asset; the dx-plan and dx-implement skills don't name it.
- Each moved rule lives in exactly one place:
  - rules 2/3/4/5/6a/11/12: the asset;
  - rules 1, 6b and 8: dx-implement;
  - revise mode: dx-plan;
  - rules 7 and 10: progress-format.
- The asset's "have a separate subagent check non-trivial conclusions" (6a) is general advice. dx-implement's verifier (6b) is the auto-mode procedure, so the two don't duplicate each other.

## Phase 5 (b44f434)
- DESIGN §7.3 now carries the re-plan/revise-mode text, since DESIGN has no separate dx-plan lifecycle section.
- In `ship-a-change.md`, example row 1.3 changed from `(user-only)` to an `(agent-runnable)` headless smoke check, to obey the final-phase rule. The narration was updated to match.
- `initialize-a-project.md` gained Step 3 (the re-run comparison), and the later steps were renumbered. No inbound anchors pointed at them.
- The docs say a confirmed handover "carries on to Finish". This follows from the general `(user-only)` say-so rule; the skill doesn't state it explicitly.
- The changeset was hand-written (`.changeset/workflow-practices.md`, minor).
- **Stale, outside scope:**
  - The root `CLAUDE.md` line 3 still says "Target projects get only a one-line dx- pointer from `dx-init`".
  - `docs/explanation/plan-and-slices.md` (~line 249) says "You invoke `/dx-implement` once per phase". That was already wrong before this change, since auto mode is the default.

## 5.3 live run → fix (40140c9)
- **What broke.** On the real `/dx-init` re-run, the agent asked each tier with a single option (only the recommendation), as the skill said "name none beyond the recommendation". `AskUserQuestion` rejects questions with fewer than 2 options. Its error told the model not to retry, so it filled the default table unasked. Evidence: the transcript `398c49b7…jsonl`, lines 72–78.
- **Fix.** Each tier question is now a real choice: the recommendation plus 2–3 alternatives from the table. Typed values are still accepted, and no cell is filled unasked; if the question can't be asked, it falls back to plain text. The `initialize-a-project` tutorial was synced.
- **Why sandbox runs missed it.** Phase 1/2 sandbox subagents answered in plain text and never hit the structured-question tool's schema. Sandbox runs with scripted answers can't catch tool-shape constraints, which is a candidate lesson.
