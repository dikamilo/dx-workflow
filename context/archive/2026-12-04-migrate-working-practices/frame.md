# Frame — migrate-working-practices

## The real problem
The dx workflow ships with no rules for how an agent works between and around skills. Delegation, model choice, re-planning, hand checks and recording corrections all live in the skills' gaps, so every project re-learns them through user corrections (the list in `change.md` is one project's set). The fixes it found stay stranded in that project.

## Who / what it affects
- **Agents in target projects.** Every session, including the ones with no dx skill loaded (rules 2, 3, 4, 5, 6a, 11, 12), plus the `dx-plan` author and the `dx-implement` coordinator (rules 1, 6b, 7, 8, 10).
- **Developers running `/dx-init`.** On a fresh project, on an existing project still carrying the one-line block, and on a project that has edited its rules.
- **This repo.** `skills/dx-init`, `skills/dx-plan`, `skills/dx-implement`, possibly `dx-diagnose` and the `progress-format` reference. `DESIGN.md` §2, §12 and §13, which today say `dx-init` writes only a one-line pointer. The `docs/` pages for these skills.

## User cases
| # | Who | Trigger | Outcome | Source |
|---|---|---|---|---|
| 1 | Developer, new project | `/dx-init`, no block | Block written with the default **Workflow Practices**; the subagent model table is set by a short per-tier interview (model + effort), recommending the Claude Code mapping and accepting any model the environment offers | dx-init today + this interview |
| 2 | Developer, project on today's one-line block | `/dx-init` re-run | Each missing default listed and user picks which to add; a missing model table triggers the same per-tier interview as case 1 | this interview |
| 3 | Developer who edited Workflow Practices (reworded, swapped the model table, dropped a rule) | `/dx-init` re-run | Each difference *in meaning* from the current default reported; per item the user adopts the default or keeps theirs; rewording that keeps the meaning is not reported; nothing overwritten silently | this interview |
| 4 | Developer whose block already matches | `/dx-init` re-run | Reports a match, writes nothing | this interview |
| 5 | Agent corrected by the user mid-session | user correction | Rule recorded where it is read next time: an amendment to a default → Workflow Practices in place; a new project-specific agent rule → the project's own section outside the block; a code rule → `/dx-standards-update`; a one-off finding → `/dx-lesson` | rule 2 |
| 6 | Agent in any session spawning a subagent | needs a subagent | Model and effort set explicitly by tier (decision-shaping / implement & verify / mechanical; a mixed task takes its heaviest tier) from the project's table | rule 12 |
| 7 | `dx-implement` auto-mode coordinator reaching a `(user-only)` row | final-phase hand check | Work branch fast-forwarded in the main checkout and the user runs the app there, never from `.worktrees/`; the agent stops and says so if it can't fast-forward | rules 7, 8 |

## Alternatives considered
- **Where rules live.** *Skill-first with a short always-on block* (chosen) vs *block-first* (all rules as prose in every session, duplicating skill behavior) vs *skills-only* (ambient rules 2, 4 and 12 would only hold while some dx skill is loaded). Skill-first spends always-on context only on rules that can't fire any other way.
- **Project-specific UI rules (9, 10).** *Keep the principle, drop the stack* (chosen): agent UI checks are headless smoke checks run once, and visual review is a final `(user-only)` row. Rejected: a config slot naming the browser tool and scope (a new surface for what a one-line project rule covers), and dropping them entirely (loses the smoke-check rule).
- **Model table.** *Tiers by judgment, with Claude Code as the default example* (chosen) vs a verbatim Claude table (goes stale, noise on other harnesses) vs per-skill spawn sites only (no guidance for subagents spawned outside dx skills, which is where rule 6a sends work).
- **Re-run behavior for the block.** *Compare by meaning and ask per difference* (chosen) vs wholesale replace (today's behavior; it silently wipes project edits) vs seed-once (projects never get updated defaults).
- **Where project rules live.** *Editable Workflow Practices in the block, with project-specific rules in the project's own section outside it* (chosen) vs a `context/` file the block points at (not always loaded on harnesses that don't follow imports) vs block-only (comparison can't tell additions from removed defaults).

**Caveats from the adversarial pass.** The first three don't block the frame; they're for `dx-plan` to handle:
- This narrows `DESIGN.md`'s zero-context-load doctrine for the managed block. It doesn't abandon it: skills stay user-invoked. The §2, §12 and §13 text must change with it.
- Meaning-level comparison is model judgment, so it may over- or under-report drift. That's acceptable because it only reports and asks, and never writes without a yes.
- Rule 6b's reason, that built-in `Explore`/`Plan` subagents don't load the project instructions file, is unverified. Plan should confirm it before it justifies "verifier must be general-purpose".
- Rule 8's "a fast-forward here doesn't count as the work branch moving" touches `dx-implement`'s Finish check. It's a design point for the plan.

## Out of scope
- Stack-specific UI-check details: `playwright-cli`, locales, viewport widths, raw i18n keys. They stay in the source project's own section.
- A config file for browser tool or check scope.
- Auto-detecting which models or harnesses are available. The interview asks instead.
- Dedicated agents. The verifier stays a built-in `general-purpose` subagent (`DESIGN.md` §3).
- Adopting Workflow Practices in this repo's own `CLAUDE.md` (dogfooding is a separate step).
- Moving the never-auto-rollback principle back into target projects.
