# ✨ Saratonin Skills: The Vibe Builder Stack

Tools for the parts of vibe building where taste and judgment matter: deciding what deserves a sprint, making a screen feel right, checking that it works and telling people what changed.

## What are you trying to do?

Imagine you're building a booking app. A customer cancels. How do you get that slot to someone who wants it?

| Where you're stuck | Start here |
| :--- | :--- |
| Should we even build a waitlist? | Use [grilling](skills/grilling/SKILL.md) to settle who gets the slot. Then ask [strategy-red-team](skills/strategy-red-team/SKILL.md) how to test demand before writing code. |
| The screen looks like a template. | Use [frontend-design](skills/frontend-design/SKILL.md) to decide what belongs first. In a shadcn project, use [shadcn-ui](skills/shadcn-ui/SKILL.md) to build it with the components you have. |
| The slot still shows as booked. | Use [systematic-debugging](skills/systematic-debugging/SKILL.md) to find where the status first goes wrong. Use [verification-before-completion](skills/verification-before-completion/SKILL.md) to check the original failure. |
| It's live. What should I say? | Give [ship-post](skills/ship-post/SKILL.md) the release notes. If you've already written a draft, go straight to [copy-editing](skills/copy-editing/SKILL.md). Neither posts on your behalf. |

## Try one skill

Use the [Skills CLI](https://github.com/vercel-labs/skills) from your project. List what's available **without installing skills**:

```bash
npx skills add saratonin-git/saratonin-skills --list
```

Install one by name, or omit `--skill grilling` to choose interactively:

```bash
npx skills add saratonin-git/saratonin-skills --skill grilling
```

Then ask your agent in plain language: **“Use grilling to help me decide who gets first dibs on a cancelled slot. Stop after one round.”** No slash command needed.

## The Stack

Each pick has a distinct job, a prompt you can try and a reason to skip it in its `SKILL.md`. **Source** links to the exact upstream revision used for the adaptation. The link beside it gives context: docs, a worked example or a practitioner's experience. Those accounts may cover a different version or several tools together. They are not performance tests of these files. **Editorial pick** means the workflow earned its place on the strength of its instructions.

<!-- SKILLS_CATALOG:START -->

```text
saratonin-skills
├── 🎨 Design (How it looks & feels)
│   ├── Frontend & UI  →  shadcn-ui
│   └── Visual direction  →  frontend-design
├── 🧠 Product (What to build & why)
│   ├── Idea discovery  →  grilling
│   └── Product bets  →  strategy-red-team
├── ⚡ Engineering (How it works & ships)
│   ├── Debugging  →  systematic-debugging
│   └── Release checks  →  verification-before-completion
└── 🎬 Content & Creator (How you share it)
    ├── Building in public  →  ship-post
    └── Editing  →  copy-editing
```

### 🎨 Design (How it looks & feels)

| Skill | Pick it when... | Try saying | Basis |
| :--- | :--- | :--- | :--- |
| [**shadcn-ui**](skills/shadcn-ui/SKILL.md) | The new screen should look like it belongs in the existing app. | Build a keyboard-friendly invite dialog using our existing components. | [Source](https://github.com/shadcn-ui/ui/blob/8e277dbcc3cb2753c3f0354455338f68443e63f8/skills/shadcn/SKILL.md) · [CLI docs](https://ui.shadcn.com/docs/cli) |
| [**frontend-design**](skills/frontend-design/SKILL.md) | You could swap in a competitor's logo and nobody would notice. | Rethink this booking page around the next available slot. | [Source](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design/SKILL.md) · [Combined design workflow](https://www.mejba.me/blog/claude-code-ui-designer) |

### 🧠 Product (What to build & why)

| Skill | Pick it when... | Try saying | Basis |
| :--- | :--- | :--- | :--- |
| [**grilling**](skills/grilling/SKILL.md) | The idea sounds good but two people could build different things from it. | Grill me on who needs a booking waitlist and what v1 should leave out. | [Source](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/productivity/grilling/SKILL.md) · [Earlier Grill Me workflow](https://dev.to/trapajim/the-agent-skills-i-use-for-development-5gi5) |
| [**strategy-red-team**](skills/strategy-red-team/SKILL.md) | One wrong assumption could waste the next sprint. | What would make our waitlist a bad bet? Give me a test we can run this week. | [Source](https://github.com/phuryn/pm-skills/blob/9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef/pm-execution/skills/strategy-red-team/SKILL.md) · [PRD command review](https://falkster.com/blog/pm-skills-2-funeral-blueprint) |

### ⚡ Engineering (How it works & ships)

| Skill | Pick it when... | Try saying | Basis |
| :--- | :--- | :--- | :--- |
| [**systematic-debugging**](skills/systematic-debugging/SKILL.md) | A bug keeps coming back after a quick fix. | Find out why a cancelled slot still looks booked. Reproduce it first. | [Source](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md) · [Worked debugging example](https://federicocalo.dev/en/blog/debugging-skill-scientific-method-and-checkpoint-pattern-in-claude-code) |
| [**verification-before-completion**](skills/verification-before-completion/SKILL.md) | The agent says it works but the only green check is lint. | Verify the booking fix and tell me exactly what you could not test. | [Source](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md) · [Practitioner account](https://adventuresinclaude.ai/posts/two-thousand-tokens-of-discipline/) |

### 🎬 Content & Creator (How you share it)

| Skill | Pick it when... | Try saying | Basis |
| :--- | :--- | :--- | :--- |
| [**ship-post**](skills/ship-post/SKILL.md) | You shipped something useful and have a commit log instead of a story. | Turn this release into a post about one thing a customer can do now. | [Source](https://github.com/coreyhaines31/marketingskills/blob/47035bbd89c1b472dc54c011189d234d68e9c234/skills/social/references/ship-post.md) · Editorial pick |
| [**copy-editing**](skills/copy-editing/SKILL.md) | The draft makes sense but it sounds like every other launch. | Tighten just the opening of my waitlist announcement. Keep the joke. | [Source](https://github.com/coreyhaines31/marketingskills/blob/47035bbd89c1b472dc54c011189d234d68e9c234/skills/copy-editing/SKILL.md) · [Editing comparison](https://agentcookbooks.com/blog/copy-editing-vs-humanizer/) |

<!-- SKILLS_CATALOG:END -->

### Worth a look outside this bundle

[Impeccable](https://github.com/pbakaus/impeccable) is worth exploring for deeper UI critique. In [one same-brief comparison](https://zidingz.com/design-skills-six-builds/), it put the sailing app's live go-or-stay verdict where the default page showed a phone mockup. That's one example, not a ranking. Use the upstream package so you get its scripts and reference library.

## Add a skill

Create `skills/<slug>/SKILL.md`. Keep the folder and `name` identical. The generator reads a small subset of [Agent Skills frontmatter](https://agentskills.io/specification): double-quoted, single-line strings with JSON escaping, two spaces per metadata field, and `metadata` last. Use a comma-separated string for tags. Here's a complete example for an original skill:

```markdown
---
name: "empty-state-review"
description: "Review an empty screen when a first-time user has no clear next step."
license: "MIT"
metadata:
  category: "Design"
  subcategory: "Interaction design"
  origin: "original"
  tags: "ux, empty-states"
  why_i_use_it: "A new user lands on a blank page."
  added: "2027-01-01"
  example: "Review the calendar before a customer has made their first booking."
  skip_when: "The screen is still loading or a request failed."
  evidence: "Editorial pick"
---

# Empty state review

Check that the screen explains why it is empty and offers one useful next action. Return the current text, a proposed replacement and the reason for the change.
```

For adaptations, set `origin` to `"curated"`. Add `upstream` as a GitHub `https://github.com/owner/repo/blob/main/path/to/file` URL and `upstream_version` as the full 40-character commit. The generator pins the published link. Credit the author, describe modifications and include the applicable license and notices in the skill directory. See [grilling](skills/grilling/SKILL.md) for the format. Add an optional `review_url` only when the evidence label describes what that page actually covers.

Run `node scripts/generate-catalog.mjs` from the root and commit `README.md` and `skills.json` with your change. Pull requests get a read-only check. GitHub Actions keeps the catalog in sync on `main`.

## Website / API endpoint

[Browse the JSON index](skills.json) or fetch the published feed:

```text
https://raw.githubusercontent.com/saratonin-git/saratonin-skills/main/skills.json
```

`categories` groups slugs by craft and focus. Look them up in `skills` for prompts, limits, tags, evidence and pinned sources. `raw_url` points to the published skill on `main`.

The [root MIT license](LICENSE) covers Saratonin's original work. Each curated directory includes its own license terms.

⭐ **Star this repo** if it helped you make a better call about what to build or ship.
