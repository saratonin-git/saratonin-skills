---
name: "verification-before-completion"
description: "Use before reporting a fix, passing tests or release readiness. Match each claim to fresh evidence from the current revision and name anything still unverified."
license: "MIT"
metadata:
  category: "Engineering"
  subcategory: "Release checks"
  origin: "curated"
  upstream: "https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md"
  upstream_version: "522986dabe61efd8bee711a6ffe30df679cf6195"
  tags: "verification, testing, handoff"
  why_i_use_it: "The agent says it works but the only green check is lint."
  added: "2027-01-01"
  example: "Verify the booking fix and tell me exactly what you could not test."
  skip_when: "You are brainstorming and nobody is claiming the change works."
  evidence: "Practitioner account"
  review_url: "https://adventuresinclaude.ai/posts/two-thousand-tokens-of-discipline/"
---

# Show what passed

Adapted by Saratonin from Jesse Vincent's Superpowers. [MIT notice](LICENSE). No companion skills required.

Before a handoff, list the user's acceptance criteria and what you plan to claim. If the user only asked for a test plan, propose checks and label them unrun. This skill does not authorize deployment, publication or changes to production.

## Match the claim to the check

| Claim | Evidence to collect |
| :--- | :--- |
| The bug is fixed | The original failing case now passes on the changed revision. Check a nearby case that should not change. |
| Tests pass | The named suite actually ran. Read totals, failures, skipped cases and the exit status. |
| It builds | The project's build command completed successfully. A passing linter is insufficient. |
| The UI works | Exercise the relevant flow in the target environment. State which viewport, inputs and interaction you checked. |
| It is live | Release or deployment evidence for the intended version and environment. A merge alone proves only a merge. |

## Verify and report

Find the project's documented commands. Inspect the scoped changes and run relevant, authorized checks against the latest edits. Read the complete result, including skipped checks and warnings. Verify any CI result is for the correct commit. Rerun affected checks after further edits. Do not disable failing tests or undo a user's changes to demonstrate a failure.

If a command fails, distinguish a product failure from an unavailable prerequisite. If a check is unsafe, lacks permission or cannot run, mark it **blocked** and give the smallest next step. A filtered suite is not the full suite. Never present a proposed result as observed.

Return a compact handoff: **claim, command or observation, result, gap**. Include counts or exit codes where available, without sensitive output. End with the narrowest conclusion the evidence supports.

Example of scope: a passing cancellation test can establish that the stored slot reopened. Without a browser check, the calendar display is still unverified.
