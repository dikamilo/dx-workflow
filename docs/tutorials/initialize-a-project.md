# Initialize a project with dx-

In this tutorial you will run `/dx-init` once against a real repo and watch it lay down the `context/` state tree that every other dx- skill reads and writes. By the end you will have the six workflow folders on disk, three seeded global standards, the built-in review Policy, empty knowledge files ready to fill, the default **Workflow Practices** in a managed block of your agent instructions file, and a `.worktrees/` entry in `.gitignore` — plus your very first work item. No prior dx- experience needed.

## Prerequisites

- The dx- skills installed in Claude Code — see [the skills reference](../reference/skills.md) for the
  full list and how they install.
- A project or repository to work in. Any language, greenfield or brownfield — dx- keeps its state in a
  single `context/` folder and does not touch your source.
- Claude Code open with that project as the working directory.

That's it. `/dx-init` is the entry point, so there is nothing to run before it.

## Step 1 — Scaffold the workflow with `/dx-init`

Open Claude Code in your project and run:

```text
/dx-init
```

> **dx-init** scaffolds the `context/` tree and reports created-or-present per artifact. It is
> idempotent by contract — *create what's missing, never change what exists without a yes* — so it is
> always safe to re-run.
>
> On a fresh repo it has one thing to ask before it writes your agent instructions file: which model
> and effort each tier of subagent work should use. One tier per question, each a real choice: the
> Claude Code default recommended first, then a couple of alternatives from the same table:
>
> **Q1.** Decision-shaping work — the output shapes a decision: an open question, comparing
> approaches, designing a module or plan. Which model and effort? Recommended: **Opus, high**.
>
> **You:** Opus, high
>
> **Q2.** Implement & verify — changing code to a known goal, or checking that a change does what its
> plan says. Recommended: **Sonnet, high**.
>
> **You:** Sonnet, high
>
> **Q3.** Mechanical — fully specified up front, no judgment calls left. Recommended: **Haiku, medium**.
>
> **You:** Haiku, medium
>
> You can also type any other model and effort, taken as given, so on another harness or provider you
> answer with its model names instead. No cell is filled without your answer. Then it prints something like:
>
> ```text
> context/foundation/                     created
> context/foundation/glossary.md          created
> context/foundation/lessons.md           created
> context/foundation/research/            created
> context/standards/global/               created
> context/standards/global/coding-style.md            created
> context/standards/global/minimal-implementation.md  created
> context/standards/global/conventions.md             created
> context/standards/frontend/             created (empty)
> context/standards/backend/              created (empty)
> context/standards/testing/              created (empty)
> context/efforts/                        created
> context/changes/                        created
> context/archive/                        created
> context/config/review-policies/       created
> context/config/templates/              created
> context/config/review-policies/plan.md               created
> context/config/review-policies/implementation.md     created
> context/config/review-policies/test-strategy.md      created
> context/config/review-policies/sessions.md           created
> context/config/templates/review-policy.md    created
> context/config/templates/review-report.md    created
> CLAUDE.md                               updated (dx:workflow block written: Opus/high, Sonnet/high, Haiku/medium)
> .gitignore                              updated (.worktrees/ added)
> ```
>
> It creates the six top-level folders (`foundation/`, `standards/`, `config/`, `efforts/`, `changes/`, `archive/`), copies the review Policy files from its bundled assets, leaves `standards/{frontend,backend,testing}/` empty for `/dx-standards-discover` to fill, and writes a one-line header into each of `foundation/glossary.md` and `foundation/lessons.md`. A few details worth knowing:
>
> - **Standards are seeded once.** It copies the three global standards only when `context/standards/` did not exist before the run. On a project that already has the folder it copies nothing and asks which shipped standards you want to add, so a re-run never brings back a standard you deleted.
> - **Workflow Practices in a managed block, not your whole file.** Between `<!-- dx:workflow:start -->` and `<!-- dx:workflow:end -->` markers it writes the default **Workflow Practices**: a pointer to the workflow, a handful of one-line rules for how the agent works in every session, and the model table you just chose. The block goes into `AGENTS.md` when that file exists and `CLAUDE.md` is absent or only points at it (for example `@AGENTS.md`); otherwise into `CLAUDE.md`, created if needed. Everything outside the markers stays yours, and there is only ever one block. See [workflow practices](../explanation/workflow-practices.md) for why these rules are always on.
> - **`.worktrees/` is git-ignored.** It adds that line to `.gitignore` (creating the file if absent, never duplicating an existing entry). `/dx-implement` auto mode keeps its git worktrees there, and it stops and points you back at `/dx-init` if the entry is missing. See [worktree isolation](../explanation/worktree-isolation.md).
>
> Then it stops and
> prints:
>
> ```text
> Next: /dx-new <idea>   — create a change or effort and start the workflow.
> ```

dx- skills never auto-chain. Each does one job, prints a `Next:` line, and stops — you decide what
runs next. Re-running `/dx-init` now would report every artifact as `present`, report the block as a
match, and change nothing.

## Step 2 — Inspect what was created

Look at the tree `/dx-init` left behind. This is the **per-project scaffold** — the state every other
skill reads and writes:

```text
context/
├── foundation/
│   ├── glossary.md          # ubiquitous language (header only for now)
│   ├── lessons.md           # accrued warnings (header only for now)
│   └── research/            # deep-dive notes land here later
├── standards/
│   ├── global/              # seeded: coding-style, minimal-implementation, conventions
│   ├── frontend/            # empty
│   ├── backend/             # empty
│   └── testing/             # empty
├── config/
│   ├── review-policies/     # seeded: plan, implementation, test-strategy, sessions
│   └── templates/           # seeded: review-policy, review-report
├── efforts/                 # large, multi-slice work
├── changes/                 # single shippable units
└── archive/                 # finished work moves here
```

For the full walk-through of what each folder is for, see
[the directory layout explanation](../explanation/directory-layout.md).

Open one of the seeded standards — it has **real content**, not a placeholder:

```text
context/standards/global/coding-style.md
```

> ```markdown
> # Coding Style
>
> Global, language-agnostic style rules. Language- or layer-specific rules live under
> `frontend/`, `backend/`, `testing/` (filled by `dx-standards-discover`).
>
> ## Naming consistency
> Follow the naming patterns already established in the codebase for variables, functions,
> types, and files. Consistency beats personal preference.
>
> ## Descriptive names
> Names state intent. Avoid cryptic abbreviations and single-letter identifiers outside
> tight loops. A reader should not need the definition to know what a name means.
> …
> ```

Now open the glossary — it is deliberately **just a header**, waiting to be filled:

```text
context/foundation/glossary.md
```

> ```markdown
> # Glossary — ubiquitous language for this project
> ```

`foundation/lessons.md` is the same: a single header line
(`# Lessons — accrued warnings and load-bearing decisions (append-only)`) and nothing else. These
knowledge files grow as you work; `/dx-init` only stamps the header so later skills have a target.

Finally, look in `context/config/review-policies/`. `implementation.md` is the built-in review **Policy** — the definition of the post-implementation gate you will run as `/dx-review implementation <change-id>` once a change is built. Its frontmatter says which targets it accepts, and its sections list the preconditions, what to load, and the dimensions it checks:

```text
context/config/review-policies/implementation.md
```

> ```markdown
> ---
> targets: container
> ---
>
> The post-implementation gate: was what got built what `plan.md` planned, and is it safe, well-structured and standards-compliant?
>
> ## Preconditions
> …
> ## Dimensions
> …
> ```

The two `-template.md` files beside it are not Policies: `review-policy.md` documents the shape a Policy follows, and `review-report.md` the shape of the report a review writes. These files are yours from now on. You may edit them, and a re-run of `/dx-init` never overwrites them — which also means a fix to the shipped `implementation` Policy in a later dx- release doesn't reach your copy until you compare and merge it by hand. To add a review of your own, see [write a review policy](write-a-review-policy.md).

Last, open the agent instructions file `/dx-init` wrote to, here `CLAUDE.md`. The block reads, trimmed:

> ```markdown
> <!-- dx:workflow:start -->
> ## Workflow Practices
>
> This project uses the dx- SDLC framework; workflow state lives under `context/`.
> These defaults are yours to edit. Put rules specific to this project in your own section outside this dx block (e.g. `## Project practices`).
>
> - **Turn corrections into durable rules.** When the user corrects you, record it where it will be read next time: …
> - **Fix bugs end to end.** Given a bug report, failing test or failing pipeline, reproduce and fix it with `/dx-diagnose` without asking how. …
> - …
> - **Set every subagent's model and effort by tier**, … A mixed task takes its heaviest tier.
>
> | Tier | Work | Model | Effort |
> | --- | --- | --- | --- |
> | Decision-shaping | … | Opus | high |
> | Implement & verify | … | Sonnet | high |
> | Mechanical | … | Haiku | medium |
> <!-- dx:workflow:end -->
> ```

Edit it like any other file you own. A rule that only fits this project, such as "run `make check` before
any commit", belongs in your own section outside the markers.

## Step 3 — Re-run after editing the block

The block is yours once written, so `/dx-init` never overwrites it. Say you reworded the corrections rule
without changing what it says, changed the bug rule to "ask before fixing any bug", deleted the
*Package repeated procedures* rule, and set the Mechanical tier to Sonnet. Re-run:

```text
/dx-init
```

> **dx-init** compares the block with the current defaults **by meaning**, one rule at a time, with the
> model table as one unit. Your reworded rule means the same thing, so it isn't reported. The rest
> comes back as one table:
>
> ```text
> Workflow Practices (CLAUDE.md) differ from the defaults:
> | Unit                          | Verdict |
> | Fix bugs end to end           | changed |
> | Package repeated procedures   | missing |
> | Model table                   | custom (your choice, shown for information) |
> ```
>
> Adopt every default, keep all of mine, or choose per row?
>
> **You:** choose per row
>
> It then asks once per `changed` or `missing` row. You keep your bug rule and adopt the missing
> rule, so it inserts that one line, in the defaults' words, at its place in the block, and leaves the
> rest exactly as it was.

A few details: a `missing` row covers both a rule you deleted and a default added in a later dx-
release, since the block carries no version, so a rule you deliberately dropped is offered again on
each re-run (only offered; "keep" writes nothing). Content in the block that matches no default is
reported as `project addition, kept` and never removed. The model table is never offered for
replacement: to be interviewed again, delete it and re-run. A block from an older dx- release, which
held only the pointer line, reads as every rule `missing`; adopting the missing model table runs the
tier interview from Step 1.

## Step 4 — (Brownfield) seed standards and domain language

If you ran `/dx-init` against an **existing** codebase, two discovery skills are the natural next move.
They mine your real code so later planning and review have project-specific context to match against.
You don't have to run them now, but they pay off early:

```text
/dx-standards-discover
```

> Mines your codebase for the conventions it already follows and writes them into
> `context/standards/frontend/`, `backend/`, and `testing/`. Walk through it in
> [Build your standards](build-standards.md).

```text
/dx-domain-discover
```

> Reads your code and docs to seed `context/foundation/glossary.md` with the project's real terms.
> Walk through it in [Build your domain language](build-domain-language.md).

On a greenfield project you can skip both — the empty files fill in naturally as you ship work and
capture terms with `/dx-domain`.

## Step 5 — Create your first work item with `/dx-new`

With the scaffold in place, start real work. `/dx-new` routes your idea to either a small **change** or
a larger **effort** — see [efforts and changes](../explanation/efforts-and-changes.md) for the
distinction. A single sign-in feature is change-sized:

```text
/dx-new "add google sign-in"
```

> **dx-new** sizes the idea as a single shippable change, derives the id `oauth-login`, scaffolds
> `context/changes/oauth-login/` with a `change.md` at `status: new`
> (`title: "Add Google sign-in"`, `type: feature`), and prints:
>
> ```text
> Next: /dx-research oauth-login <topic>   → /dx-frame oauth-login   → /dx-plan oauth-login
>   (both optional — small/clear work can go straight to /dx-plan oauth-login)
> ```

That's the whole handoff: `/dx-init` set up the workspace, `/dx-new` opened your first change. The full
change lifecycle — research, frame, plan, implement, review, archive — is its own tutorial, linked
below.

## What you built

After this session your project has, on disk:

- `context/` with its six top folders: `foundation/`, `standards/`, `config/`, `efforts/`, `changes/`, `archive/`.
- Three seeded global standards with real content: `context/standards/global/coding-style.md`,
  `minimal-implementation.md`, and `conventions.md`.
- Empty `standards/{frontend,backend,testing}/` folders, ready for `/dx-standards-discover`.
- The review Policy files in `context/config/review-policies/`: the built-in `plan.md`, `implementation.md` and `test-strategy.md` and `sessions.md` Policies, and the `review-policy.md` and `review-report.md` templates in `context/config/templates/`.
- Header-only knowledge files: `context/foundation/glossary.md` and `context/foundation/lessons.md`.
- The default Workflow Practices, with the model table you chose, in a managed `<!-- dx:workflow:start/end -->` block in `AGENTS.md` or `CLAUDE.md`.
- A `.worktrees/` line in `.gitignore`.
- Your first change scaffolded at `context/changes/oauth-login/` (`status: new`).

## Where to next

- [Ship a change](ship-a-change.md) — take `oauth-login` through the full lifecycle to archived. This
  is the natural next tutorial.
- [Build your standards](build-standards.md) — fill the empty `frontend/`, `backend/`, and `testing/`
  standards from your real codebase.
- [Build your domain language](build-domain-language.md) — seed and sharpen
  `context/foundation/glossary.md`.

## Related

- [Skills reference](../reference/skills.md) — every dx- command at a glance, including `/dx-init`.
- [Directory layout](../explanation/directory-layout.md) — what each folder under `context/` is for.
- [Efforts and changes](../explanation/efforts-and-changes.md) — how `/dx-new` decides which one you
  need.
- [Knowledge layer](../explanation/knowledge-layer.md) — how standards, glossary, and lessons feed
  every later skill.
- [Workflow practices](../explanation/workflow-practices.md) — what the managed block holds and why
  it is always on.
