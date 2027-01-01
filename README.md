# ✨ Saratonin Skills — The Vibe Builder Stack

> **Battle-tested AI agent skills for vibe builders who ship products that actually work, look great, and are fun to build.**

Most vibe-coded apps look like generic AI slop and break the moment someone clicks around. This is my living library of **original** and **curated** Agent Skills — organized by craft so your AI coding agent builds with real taste, clean structure, and zero fluff.

## Quick Install

Install the full stack with the Skills CLI:

```bash
npx skills add saratonin-git/saratonin-skills
```

Or grab a single skill:

```bash
npx skills add saratonin-git/saratonin-skills --skill shadcn-ui
```

## The Stack

<!-- SKILLS_CATALOG:START -->

```text
saratonin-skills
└── 🎨 Design (How it looks & feels)
    └── Frontend & UI  →  shadcn-ui
```

### 🎨 Design (How it looks & feels)

| Skill | Focus | Origin | Why It's In The Stack | Tags |
| :--- | :--- | :--- | :--- | :--- |
| [**shadcn-ui**](skills/shadcn-ui/SKILL.md) | Frontend & UI | [Curated](https://ui.shadcn.com) | Stops AI agents from hand-rolling custom divs and hardcoded hex colors — enforces semantic tokens and accessible Radix/shadcn composition. | `design-system` `react` `tailwind` `ui` |

<!-- SKILLS_CATALOG:END -->

## Adding a Skill

Every skill lives in a flat `skills/<skill-slug>/SKILL.md` folder so agent auto-discovery and `npx skills add` work out of the box. Categories are driven purely by frontmatter:

```yaml
---
name: my-skill
description: Short summary of what this skill does and when to use it.
category: Design # Design (How it looks & feels) | Product (What to build & why) | Engineering (How it works & ships) | Content & Creator (How you share it)
subcategory: Frontend & UI
origin: original # or "curated"
upstream: https://... # optional, for curated skills
license: MIT # optional
tags: [tag-one, tag-two]
why_i_use_it: One-liner on why this skill earned a spot in the stack.
added: 2027-01-01
---
```

Push to `main` and GitHub Actions automatically rebuilds the category tree, catalog tables, and [`skills.json`](./skills.json).

## Website / API Endpoint

Fetch the live catalog (including the category tree) directly from GitHub Raw:

```
https://raw.githubusercontent.com/saratonin-git/saratonin-skills/main/skills.json
```

---

⭐ **Star this repo** if it helped you ship something cooler than generic AI slop.
