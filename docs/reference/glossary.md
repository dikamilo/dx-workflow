# Glossary

This glossary defines the vocabulary of the **dx- workflow itself** — the terms you meet while running the skills, reading the files under `context/`, and moving work through the lifecycle. It is *not* your project's domain glossary. Your project builds its own ubiquitous-language dictionary at `foundation/glossary.md` (defined below under **Glossary (`foundation/glossary.md`)**), and the dx- domain skills help you write it — but that file names *your* business concepts (Customer, Invoice, Cart), whereas the terms here name the *machinery* of dx-. Entries are alphabetical; each links to the page that explains it in depth.

**Archive** — the act of moving a finished change or effort folder to `context/archive/<date>-<id>/` and stamping `archived_at` in its `change.md` (status becomes `archived`). Done by `/dx-archive`. See [directory layout](../explanation/directory-layout.md).

**Behavior-preserving gate** — the extra check the `implementation` review Policy runs on a `refactor`-type change: it verifies the change altered structure only, leaving observable behavior identical. See [find refactors](../tutorials/find-refactors.md).

**Brainstorm (`brainstorm.md`)** — the record of a divergent conversation held *before* a container exists, about whether an idea is worth building at all: the alternatives weighed, the priced do-nothing and why it lost, the routing conclusion, and what is explicitly not being done. Produced by `/dx-brainstorm`; read as settled context by `/dx-frame`, `/dx-plan`, and `/dx-roadmap`. Deciding to build nothing is a valid terminal outcome that writes no file. See [skills reference](skills.md).

**Brief (`foundation/briefs/<slug>.md`)** — the recorded ground a decision stands on: its scope, rules, decisions, and open risks, with every substantive claim carrying an [evidence tag](../explanation/evidence-tags.md) and a source path, and the unsupported ones named as assumptions rather than quietly asserted. Written by `/dx-distill` alongside a companion `<slug>.interview.md`; read as settled context by `/dx-new`, `/dx-frame`, and `/dx-plan`. Unlike a frame it belongs to no container and outlives any one change; unlike research its provenance is per claim, not per file. See [distill a brief](../tutorials/distill-a-brief.md).

**Candidate** — one ephemeral, numbered entry an Explore run presents inline: the fields its Policy's `## Candidates` declares plus a strength tag (`Strong | Worth exploring | Speculative`), with a site count where one rule is broken in many places. It has no stable number and no resolution status, and it is a file only if you promote it. A Policy with `promote: off` (such as `sessions`) yields report-only Candidates that are never promoted: they are printed and the run stops. Container runs produce Findings instead. See [policy-driven review](../explanation/policy-driven-review.md).

**Change** — one shippable unit of work, the atomic container of the workflow; its identity and metadata live in `change.md`. A change moves `new → planned → implementing → implemented → reviewed → archived`. See [efforts and changes](../explanation/efforts-and-changes.md).

**Container** — the general term for either level of work: a change or an effort. Both carry a `.md` identity file and a status lifecycle; discovery-entry skills *promote* findings into one. See [efforts and changes](../explanation/efforts-and-changes.md).

**Context (`context/`)** — the root folder that holds all file-derived workflow state in an adopting project. It has exactly six top-level folders: `foundation/`, `standards/`, `config/`, `efforts/`, `changes/`, and `archive/`. See [directory layout](../explanation/directory-layout.md).

**Deep vs shallow module** — the module-design vocabulary used when hunting refactors: a module's *depth* is the functionality it hides divided by the interface it exposes. Deep is good (much hidden, narrow interface); a shallow module like `config-loader` is a wide pass-through that exposes almost as much as it hides. See [find refactors](../tutorials/find-refactors.md).

**Diagnosis (`diagnosis.md`)** — the artifact a promoted bug carries into its change: a minimised reproduction, ranked hypotheses, and a regression test. `/dx-plan` reads it the same way it reads research. See [diagnose a bug](../tutorials/diagnose-a-bug.md).

**Discovery entry** — a skill that starts work from a raw finding rather than an existing container, then *promotes* it: `/dx-diagnose` (a bug), `/dx-refactor-discover` (a shallow module), and `/dx-brainstorm` (a raw idea — the one entry that may deliberately promote nothing). See [skills reference](skills.md).

**Effort** — larger work that does not fit in one change; its identity lives in `effort.md`, and it decomposes into child changes via a roadmap. An effort moves `new → scoped → in-progress → done → archived`. See [efforts and changes](../explanation/efforts-and-changes.md).

**Evidence tag** — the marker on a claim in a brief naming what kind of source backs it: `[INTERVIEW]`, `[DATA]`, `[DOCUMENT]`, `[PRODUCT]`, `[BENCHMARK]`, `[SYNTHETIC]`, or `[ASSUMPTION]`. The tags name a *kind* of source, not a quality ranking, and they feed the brief's **Coverage** line — an arithmetic of what is sourced versus assumed, deliberately not a validation score. See [evidence tags](../explanation/evidence-tags.md).

**Explore run** — a `/dx-review` run over the repo or chosen folders rather than a container, for a Policy whose `targets` is `explore` or `both`. It presents ranked Candidates inline, writes no `reviews/` report, and ends with one question about which to promote, unless the Policy sets `promote: off`, in which case it prints and stops. See [run test-strategy on a folder](../tutorials/review-a-folder-with-test-strategy.md) and [read a sessions report](../tutorials/run-sessions-retrospective.md).

**Feedback-loop-first debugging** — the discipline `/dx-diagnose` enforces: build a tight, red-capable feedback loop that reproduces the failure *before* hypothesising about causes. See [diagnose a bug](../tutorials/diagnose-a-bug.md).

**File-derived state** — the founding principle that every piece of workflow state is plain markdown on disk, and nothing is maintained that could instead be derived (lists from `ls`, status from frontmatter, progress from checkboxes). See [directory layout](../explanation/directory-layout.md).

**Foundation (`foundation/`)** — the folder of stable, long-lived reference docs for a project: its glossary, its lessons, and background research. Unlike a change folder, foundation content outlives any single unit of work. See [knowledge layer](../explanation/knowledge-layer.md).

**Frame (`frame.md`)** — the settled problem definition, the WHAT: the real problem, who it affects, the alternatives considered, and what is explicitly out of scope — plus an optional user cases section for user-facing work. An effort's user cases are a headline sketch only; a slice can run `/dx-frame` again in a narrower mode to add its own `## User cases` on top. Produced by `/dx-frame`; read by `/dx-plan`. See [research and frame](../explanation/research-and-frame.md).

**Glossary (`foundation/glossary.md`)** — your *project's* ubiquitous-language dictionary. It is written only by the two domain skills (`/dx-domain-discover` and `/dx-domain`) and names business concepts, not workflow machinery. (This page you are reading is the workflow glossary — a different thing.) See [knowledge layer](../explanation/knowledge-layer.md).

**Handoff scaling** — the way `/dx-plan` scales its interview down by whatever upstream steps already settled: if a `frame.md` and research exist, it asks fewer questions; from a bare `change.md` it front-loads framing. See [handoff scaling](../explanation/handoff-scaling.md).

**Interview** — the one-question-at-a-time alignment loop the skills use to reach agreement. Each question offers 2–4 options with one marked recommended; never a batch form. See [research and frame](../explanation/research-and-frame.md).

**Lesson (`foundation/lessons.md`)** — an append-only note capturing a cautionary or decisional insight from real work. It is the anteroom to a standard: repeated or hardened lessons graduate into prescriptive rules. See [knowledge layer](../explanation/knowledge-layer.md).

**Model-invoked skill** — a skill that can auto-fire from context without you typing its command. Only two are model-invoked: `/dx-diagnose` and `/dx-domain`. See [skills reference](skills.md).

**No auto-chain** — the rule that skills never call one another. Each does exactly one job, prints a `Next:` suggestion, and stops; you run the next command. (And failure never auto-rolls-back — you confirm first.) See [skills reference](skills.md).

**Phase** — one section of a `plan.md`, ideally shaped as a vertical slice so completing it produces a demoable increment rather than a half-finished layer. See [plan and slices](../explanation/plan-and-slices.md).

**Plan (`plan.md`)** — the solution design, the HOW: the phased approach to building a change, plus the `## Progress` section it owns. Written by `/dx-plan`, flipping the change to `status: planned`. See [plan and slices](../explanation/plan-and-slices.md).

**Policy (`context/config/review-policies/<policy-id>.md`)** — the user-editable definition of one kind of review: its preconditions, what it loads, the dimensions it checks, optional `## Questions` gates and `## Candidates` fields, what a pass sets, and which targets it accepts. The file name is its ID, so `implementation.md` runs as `/dx-review implementation <change-id>`. `/dx-init` seeds the built-in `plan`, `implementation`, `test-strategy` and `sessions` Policies and never overwrites a copy you edited. A new kind of review is a new Policy, not a new skill. See [policy-driven review](../explanation/policy-driven-review.md).

**Priors & gotchas** — the section of a `plan.md` fed by matched lessons: the known traps and hard-won cautions relevant to this change, surfaced before you start building. See [plan and slices](../explanation/plan-and-slices.md).

**Progress (`## Progress`)** — the checkbox section inside `plan.md` that is the single source of truth for execution state: `- [ ]` pending, `- [x]` done with ` — <short-sha>` appended when a step lands. Resume is the first `- [ ]` in document order. See [plan and slices](../explanation/plan-and-slices.md).

**Promote** — what a discovery-entry skill does when it turns a finding into a proper change or effort container, giving it an identity file and a lifecycle. See [skills reference](skills.md).

**Research (`research/<topic>.md`)** — gathered, provenance-stamped evidence — from the codebase or external sources — that informs framing and planning. Produced by `/dx-research`. Its provenance is stamped per *file* on one investigated topic; a **brief** records provenance per *claim* across a whole decision. See [research and frame](../explanation/research-and-frame.md).

**Review gate** — a report-only quality checkpoint: `/dx-review plan` (the built-in `plan` Policy) before implementation and `/dx-review implementation` (the built-in `implementation` Policy) after. Gates only *report* findings; they never edit or act on them. See [skills reference](skills.md).

**Review triage** — the step, run via `/dx-review-triage`, that decides what to do with each review finding (fix now, defer to a lesson, or dismiss). It is the sole skill that acts on a finding from any review report — a Policy's `reviews/<policy-id>.md` (a legacy `plan-review.md` or `impl-review.md` is no longer read). See [review and triage](../tutorials/review-and-triage.md).

**Roadmap (`roadmap.md`)** — an effort's ordered list of vertical slices, each mapping to exactly one child change. Produced by `/dx-roadmap`. See [efforts and changes](../explanation/efforts-and-changes.md).

**Slice** — one item on an effort's roadmap: a vertical, end-to-end tracer bullet that becomes a single child change (e.g. `payments-schema`, `payments-api`, `payments-ui`). See [efforts and changes](../explanation/efforts-and-changes.md).

**Standard** — a prescriptive, project-wide rule living under `context/standards/` (e.g. `context/standards/global/coding-style.md`). Standards are matched into every plan and enforced. See [knowledge layer](../explanation/knowledge-layer.md).

**Standards to apply** — the checklist inside a `plan.md` listing the specific standards matched to this change, so the build conforms to them. See [plan and slices](../explanation/plan-and-slices.md).

**Tracer bullet / vertical slice** — an end-to-end, demoable increment that cuts through every layer (schema → api → ui) rather than completing one horizontal layer at a time. The shape a good phase or slice takes. See [plan and slices](../explanation/plan-and-slices.md).

**Type (change `type`)** — the `type` field in `change.md`: `feature | defect | refactor | migration`. It activates conditional characteristics in the plan (e.g. a defect wants a failing test first; a refactor wants a behavior-preserving gate). See [efforts and changes](../explanation/efforts-and-changes.md).

**User-invoked skill** — a skill reachable only by typing its slash command; it contributes zero context load until called. Every dx- skill except the two model-invoked ones is user-invoked. See [skills reference](skills.md).

**Workflow Practices** — the shipped default rules for how an agent works in the dx- workflow, written by `/dx-init` inside the managed `dx:workflow` block of your `AGENTS.md` or `CLAUDE.md` and so always loaded. They are short one-liners plus a subagent model table, and they are yours to edit; a re-run of `/dx-init` compares them with the current defaults by meaning and asks before writing. Your project's own agent rules sit beside them in a section outside the block, not inside. Not a **Standard** (a rule about code, matched into a plan only when relevant) and not a **Lesson**. See [workflow practices](../explanation/workflow-practices.md).

## Related

- [Docs home](../README.md) — the map of the whole dx- documentation set.
- [Skills reference](skills.md) — every skill's command, inputs, and outputs, for the terms that name skills.
- [Workflow overview](../explanation/workflow-overview.md) — how these terms fit together into one lifecycle.
