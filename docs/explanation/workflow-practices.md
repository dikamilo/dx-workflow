# Understanding Workflow Practices

Almost everything in dx- costs nothing until you call it: a skill loads when you type its command. **Workflow Practices** are the exception. They are a short set of rules for how the agent works, written by `/dx-init` into a managed block of your `AGENTS.md` or `CLAUDE.md`, so every session reads them whether or not a dx skill is running. This page explains what goes into that block and what stays out, where your own rules go, why the model table is yours to choose, and what a re-run of `/dx-init` does to a block you have edited.

## What's always on, and why so little

Every rule has a cost when it's always loaded: it takes context in every session, relevant or not. So dx- splits rules **skill-first**. A rule that a skill runs lives in that skill and loads only with it. The block gets only the rules that can't fire any other way, because the moment they apply often comes when no dx skill is loaded:

| Rule | Lives in | Why there |
|---|---|---|
| Turn corrections into durable rules | Workflow Practices | A correction can come in any session |
| Fix bugs end to end with `/dx-diagnose` | Workflow Practices | Sends a bug report to the skill without you asking how |
| Don't ship a hack silently | Workflow Practices | Applies to any fix, in or out of a skill |
| Run independent work in parallel sessions | Workflow Practices | Spans sessions, so no single skill owns it |
| Keep the main context clean (delegate to subagents) | Workflow Practices | Any session can fan out |
| Package repeated procedures as a project skill | Workflow Practices | Only noticed across sessions |
| Set every subagent's model and effort by tier | Workflow Practices | Covers subagents spawned outside dx skills too |
| Re-plan, don't push through | `/dx-implement`, `/dx-plan` revise mode | Only matters mid-implementation |
| Verify with a separate subagent | `/dx-implement` auto mode | Part of the coordinator's procedure |
| `(user-only)` rows go last; agent UI checks are smoke checks | `progress-format` (read by `/dx-plan`, `/dx-implement`, `/dx-tdd`) | Only matters when a plan is written or run |
| Hand the running app over from the main checkout | `/dx-implement` auto mode | Only matters at a `(user-only)` row |

Each rule in the block is one line. Putting every rule in the block would repeat what the skills already do and cost context in every session. Putting none there would mean that recording a correction or picking a subagent's model only happens while some dx skill is loaded. This split keeps the always-on cost down to the rules that need it.

## Your own section, outside the block

The defaults are yours to edit in place: reword a rule, tighten it, drop one you don't want. Rules that only fit your project go somewhere else: in your own section **outside** the `<!-- dx:workflow:start/end -->` markers, for example `## Project practices`. `/dx-init` doesn't create that section. The agent adds it the first time a correction needs it.

Keeping project rules out of the block is what lets a re-run compare the block with the defaults: anything inside is measured against a default, anything outside is never looked at. Content you do put inside that matches no default is reported as `project addition, kept` and left alone.

## Where a correction goes

The first rule tells the agent where to record a correction so it is read next time:

- **An amendment to a rule in the block**: the block, in place.
- **A new agent rule for this project**: your own section outside the block.
- **A rule about code**: a standard, via `/dx-standards-update`.
- **A one-off warning or decision**: a lesson, via `/dx-lesson`.

Standards and lessons load only when a plan matches them, so a rule about how the agent works doesn't belong there: it would be missing from exactly the sessions that need it. See [the knowledge layer](knowledge-layer.md).

## The model table is your choice

The last rule asks for every subagent's model and effort to be set explicitly, chosen by how much judgment the work needs: **decision-shaping** (the output shapes a decision), **implement & verify** (changing code to a known goal, or checking it), and **mechanical** (fully specified, no judgment left). A task that mixes kinds takes its heaviest tier.

The table that maps those tiers to models is a default you choose, not a fixed answer. A fresh `/dx-init` asks one question per tier and recommends the Claude Code mapping (Opus/high, Sonnet/high, Haiku/medium). It accepts any model and effort string, because your project may run another harness or provider. The tiers stay stable as models change; only the cells go stale, and those are yours to update.

## Re-running `/dx-init`: compare, don't replace

Once written, the block belongs to the project, so a re-run never overwrites it. Instead it compares the block with the current defaults **by meaning**, one unit at a time (the heading, each preamble line, each rule, and the model table as a whole):

- **Rewording that keeps the meaning** matches and isn't reported.
- **`changed`**: your version means something else.
- **`missing`**: the block lacks the rule. The block carries no version, so a rule you deleted and a default added in a later release look the same. A rule you dropped on purpose is offered again on each re-run, but only offered.
- **`custom`**: your model table differs. This is shown for information only and never offered for replacement. Delete the table and re-run to be interviewed again.
- **`project addition, kept`**: content matching no default. Never removed.

You get one table and one question: adopt every default, keep all of yours, or choose per row. Only the rows you accept are written, in the defaults' words. A block that already matches is reported as a match and nothing is written. A block from an older release, holding only the pointer line, goes through the same path: every rule reads `missing`, and adopting the model table runs the tier interview.

The comparison is model judgment, so it can over- or under-report a difference. That is acceptable because it only reports and asks. The alternatives were worse: replacing the block on every re-run silently wipes your edits, and writing it once means you never get improved defaults.

## What was left out

- **No config file** for browser tools or check scope. A one-line rule in your own section covers it.
- **No auto-detection** of which models or harnesses you have. The interview asks.
- **No stack-specific rules** in the defaults (browser tool names, locales, viewport widths). Those belong in your own section.
- **No rollback rule.** Never auto-rolling back is built into the skills that could roll back, not into your instructions file.

## Related

- [Initialize a project](../tutorials/initialize-a-project.md) — the model interview, the block, and a re-run on an edited block, step by step.
- [Skills reference](../reference/skills.md) — `/dx-init`, and the skills that carry the rules kept out of the block.
- [Worktree isolation](worktree-isolation.md) — the verifier and the handover from the main checkout.
- [Plans and slices](plan-and-slices.md) — final-phase `(user-only)` rows, smoke checks and revise mode.
- [Workflow overview](workflow-overview.md) — why every skill is otherwise zero context load.
