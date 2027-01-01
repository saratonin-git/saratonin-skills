# Saratonin's Skills Library

A personal, Agent Skills–compliant library of AI agent skills — mixing original workflows I build and curated skills I rely on every day.

Every skill lives in `skills/<slug>/SKILL.md` with YAML frontmatter as the single source of truth. Pushing to `main` automatically regenerates [`skills.json`](./skills.json) and updates the catalog below.

## Install

Install skills directly with the Skills CLI:

```bash
npx skills add saratonin-git/saratonin-skills
```

Or install a specific skill:

```bash
npx skills add saratonin-git/saratonin-skills --skill shadcn-ui
```

## Skills Catalog

<!-- SKILLS_CATALOG:START -->

| Skill | Origin | Description | Tags |
| :--- | :--- | :--- | :--- |
| [**shadcn-ui**](skills/shadcn-ui/SKILL.md) | [Curated](https://ui.shadcn.com) | Manages shadcn/ui components and design systems — adding, searching, fixing, styling, and composing UI with semantic tokens and CLI tooling. | `design-system` `react` `tailwind` `ui` |

<!-- SKILLS_CATALOG:END -->

## Adding a Skill

1. Create `skills/<skill-slug>/SKILL.md` (plus an optional `resources/` folder for scripts or references).
2. Add frontmatter at the top:

```yaml
---
name: my-skill
description: Short summary of what this skill does and when to use it.
origin: original # or "curated"
upstream: https://... # optional, for curated skills
license: MIT # optional
tags: [tag-one, tag-two]
why_i_use_it: One-liner on why this skill earned a spot in the library.
added: 2027-01-01
---
```

3. Commit and push to `main` — the GitHub Action automatically rebuilds `skills.json` and this README table.

## Using as a Website API

Fetch the live catalog directly from GitHub Raw:

```
https://raw.githubusercontent.com/saratonin-git/saratonin-skills/main/skills.json
```
