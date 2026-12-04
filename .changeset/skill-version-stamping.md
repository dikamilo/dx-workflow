---
"dx-workflow": patch
---

Every skill now records the release it shipped in as `metadata.version` in its `SKILL.md` frontmatter, so you can tell which version is installed. The version is stamped automatically during each release; a skill installed from a branch between releases shows the last released version.
