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
