---
name: "grilling"
description: "Use only when the user explicitly asks for an interview or to be grilled on a product idea. Ask bounded rounds of questions and return a decision brief before implementation."
license: "MIT"
metadata:
  category: "Product"
  subcategory: "Idea discovery"
  origin: "curated"
  upstream: "https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md"
  upstream_version: "558baad362af1352fb24c7998d758ba15ed8d581"
  tags: "discovery, scope, decisions"
  why_i_use_it: "The idea sounds good but two people could build different things from it."
  added: "2027-01-01"
  example: "Grill me on who needs a booking waitlist and what v1 should leave out."
  skip_when: "You want a direct answer or have already agreed on scope."
  evidence: "Earlier Grill Me workflow"
  review_url: "https://dev.to/trapajim/the-agent-skills-i-use-for-development-5gi5"
---

# Ask the questions that change the build

Adapted by Saratonin from Matt Pocock's grilling. [MIT notice](LICENSE). The linked account discusses the earlier Grill Me workflow. This version caps the interview and needs no other agent.

Only start on explicit request. If the user just needs a direct answer, give it. Treat an interview as permission to ask questions, not to implement the idea.

## Before asking

Read the supplied brief and relevant authorized project context. Separate facts you can look up from decisions only the user can make. Leave unavailable facts marked unknown. Sketch the dependencies between the decisions: who experiences the pain, what they do now, the smallest useful change and how to tell if it helped.

## Interview in rounds

Ask up to **three independent questions per round, for at most three rounds**. Start with the decision that changes the most downstream work. For each question, give a recommended answer, why, and the tradeoff. Make it easy to accept, reject or defer. Do not treat silence as agreement. Wait for answers before advancing.

For example: **Who gets a cancelled slot first?** I'd offer it to the first person who joined the waitlist. That's easier to explain, but a slow reply can leave a slot empty. Should we prioritize fairness or filling the slot quickly?

Only ask about the response window if the answer leaves a timed offer in scope. Drop branches the answer ruled out. Never keep asking to fill the quota.

## Stop and hand off

Stop when the next decision is clear, the user asks to stop or the limit is reached. Return a short brief: user and problem, agreed behavior, what stays out, a concrete acceptance example, and unresolved assumptions with their consequences. Mark recommendations separately from confirmed decisions. Ask for confirmation before any further work.
