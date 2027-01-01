---
name: "strategy-red-team"
description: "Use to challenge a product bet, roadmap or PRD. Rank the assumptions that could change the decision and propose the cheapest credible test for each."
license: "MIT"
metadata:
  category: "Product"
  subcategory: "Product bets"
  origin: "curated"
  upstream: "https://github.com/phuryn/pm-skills/blob/main/pm-execution/skills/strategy-red-team/SKILL.md"
  upstream_version: "9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef"
  tags: "product, assumptions, experiments"
  why_i_use_it: "One wrong assumption could waste the next sprint."
  added: "2027-01-01"
  example: "What would make our waitlist a bad bet? Give me a test we can run this week."
  skip_when: "There is no product decision yet. Clarify the idea first."
  evidence: "PRD command review"
  review_url: "https://falkster.com/blog/pm-skills-2-funeral-blueprint"
---

# Test the bet before building it

Adapted by Saratonin from Pawel Huryn's strategy-red-team. [MIT notice](LICENSE). The review covers the upstream red-team-prd command that calls this method. Use this version directly in the current conversation, without sending the plan to other models.

Start by writing the decision in one line: **We should build X for Y because Z.** If you cannot identify the decision, ask what choice the user needs to make. If they only need wording edits, skip this review.

## Find the claims that matter

1. Separate observed behavior and cited evidence from inference. Ask of each claim: would we still make the same decision if it were false? Discard claims where the answer is yes.
2. Give the strongest case for each remaining claim, then a credible alternative explanation. State what would distinguish them. If evidence already addresses the objection, say so.
3. Rank up to five claims by the cost of being wrong, plausibility of being wrong and how cheaply the team can learn. Explain the order in plain terms. Do not invent probabilities or manufacture a quota of objections.

## Give a decision, not a risk register

For each claim return **Fails if / Evidence we have / Cheapest test / Stop or change course if**. Specify the observation window, relevant population and what would count as inconclusive. Use supplied thresholds or mark a proposed decision rule for agreement before testing.

Example: a waitlist only helps if people can use a last-minute opening. With permission, a team could manually offer the next ten cancellations to opted-in customers. If the team needs three extra bookings to cover staffing, fewer than three incremental fills would miss that target. Compare with normal fills and flag uncertainty from the small sample. Those numbers are illustrative, not observed results.

End with what holds up, what you cannot judge and **one next test** worth doing first. Stop at the proposal. Do not contact customers, change a roadmap or run an experiment.
