---
name: dx-init
description: Scaffold the dx- SDLC state tree (context/) in this project and seed the baseline standards and review Policies.
disable-model-invocation: true
metadata:
  version: "1.7.0"
---

# dx-init

Set up the `context/` tree the dx- workflow reads and writes. **Idempotent by contract:** create what's missing, never change what exists without a yes. Re-running is safe.

## Scaffold

Create (only if absent) under `context/`:

```
foundation/    glossary.md, lessons.md, research/
standards/     global/, frontend/, backend/, testing/
efforts/  changes/  archive/
config/        review-policies/, templates/
```

- **Standards:** decide first whether `context/standards/` existed before this run.
  - **Absent (fresh context):** seed the three global standards by copying `${CLAUDE_SKILL_DIR}/assets/standards/global/*.md` into `context/standards/global/`.
  - **Present:** copy nothing — a project removes and replaces the shipped standards, and re-seeding resurrects what it deleted. List the shipped standards that aren't in `context/standards/global/` and ask which, if any, to copy. Copy only the ones the user names; never overwrite an existing file.
- **Seed the review Policies and templates** by copying `${CLAUDE_SKILL_DIR}/assets/config/` into `context/config/` (`review-policies/*.md` and `templates/*.md`), missing files only. They are user-owned from then on: `/dx-review` reads them, and a project may edit or add to them.
- `standards/{frontend,backend,testing}/` ship **empty** — `dx-standards-discover` fills them per-project from the real codebase.
- `foundation/glossary.md` and `foundation/lessons.md` get a one-line header each and nothing more (e.g. `# Glossary — ubiquitous language for this project` / `# Lessons — accrued warnings and load-bearing decisions (append-only)`). They stay empty; `dx-domain-discover` and `dx-lesson` fill them.

## Agent instructions file

Write to the project's root `AGENTS.md` when it exists and `CLAUDE.md` is absent or holds only a pointer to it (e.g. `@AGENTS.md`); otherwise write to `CLAUDE.md`, creating it if absent. Keep everything dx- owns inside one managed block, so later injections edit only that block and the rest of the file stays the user's. The block holds the **Workflow Practices**, the always-loaded defaults in `${CLAUDE_SKILL_DIR}/assets/workflow-practices.md`:

```markdown
<!-- dx:workflow:start -->
<contents of workflow-practices.md, model table as chosen>
<!-- dx:workflow:end -->
```

- **No block yet:** interview for the model table first, one question per tier asking its model and effort. Make each a real choice: the asset's value first as the recommendation (the Claude Code default), then two or three alternatives drawn from the table (a neighbouring tier's model, or the same model at another effort). Accept any other model and effort the user types, as given: the project may run another harness or provider. Never fill a cell the user wasn't asked about; if the question can't be asked, ask it in plain text. Then append the block, the asset copied verbatim except for the chosen Model and Effort cells.
- **Block present:** the project owns it now, so compare instead of overwriting. Compare its inner contents with the asset **by meaning**, one unit at a time: the heading, each preamble line, each rule bullet, and the model table as a whole. A unit reworded with the same meaning matches and goes unreported. Print one drift table of the rest:
  - `changed`: the block's version means something else;
  - `missing`: the block lacks it. The block carries no version, so a default never adopted, since removed, or new since the block was written all read as `missing`;
  - `custom`: the model table differs. This is information, not drift: the table is the project's choice and is never offered for replacement (delete it and re-run to be interviewed again);
  - `project addition, kept`: block content matching no default. Never delete or move it.

  With no `changed` or `missing` row, report the match and write nothing. Otherwise ask one question: adopt every default, keep all of mine, or choose per row (then one question per `changed` or `missing` row). Write only the accepted rows, in the asset's words: a `changed` unit replaced in place, a `missing` one inserted at its asset position. Adopting a missing model table runs the interview above for its cells. Nothing is written without a yes, and never a second block.

## .gitignore

Ensure the project's `.gitignore` lists `.worktrees/` — where `/dx-implement` auto mode keeps its worktrees. Create the file if absent, else append the line if missing; never duplicate an existing entry.

## Done when

The tree above exists, the review Policy and template files are in place, the global standards are seeded (fresh context) or the user was asked about additions (existing context), the agent instructions file carries exactly one `dx:workflow` block (fresh: the Workflow Practices with the interviewed model table; present: compared with the defaults, with only the rows the user accepted written), and `.gitignore` ignores `.worktrees/`. Print a short created/present status per artifact, listing each review Policy and template file, the `.gitignore` entry, and the block with its target file (written, plus the chosen model and effort per tier; or present, with the drift rows adopted and kept, or a match), then:

```
Next: /dx-new <idea>   — create a change or effort and start the workflow.
```

Stop. Do not chain into another skill.
