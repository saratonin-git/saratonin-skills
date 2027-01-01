---
name: "frontend-design"
description: "Use when designing a new interface or rethinking a generic screen. Choose a visual direction grounded in the product, then check the result at mobile and desktop sizes."
license: "Apache-2.0"
metadata:
  category: "Design"
  subcategory: "Visual direction"
  origin: "curated"
  upstream: "https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md"
  upstream_version: "719bc4d770751e89b8937629f83a2f87bcdef070"
  tags: "art-direction, typography, layout, ui"
  why_i_use_it: "You could swap in a competitor's logo and nobody would notice."
  added: "2027-01-01"
  example: "Rethink this booking page around the next available slot."
  skip_when: "The layout is settled and only a component needs fixing."
  evidence: "Combined design workflow"
  review_url: "https://www.mejba.me/blog/claude-code-ui-designer"
---

# Give the screen a point of view

**Modified by Saratonin from Anthropic's frontend-design.** This shorter workflow adds a booking example, scope checks and a handoff. [Apache 2.0 license](LICENSE.txt)

Start with the decision the screen helps someone make. If the user wants only a bug fix or has supplied an exact design, preserve that scope. Do not redesign the surrounding product.

## Find the thing that belongs here

Read the brief, existing interface, available content and brand constraints. Finish the sentence: **A [person] opens this screen to [do something], so the first thing they need is [information or action].** If the missing information would change the direction, ask one focused question. Do not invent customer quotes, performance numbers or availability.

Sketch two different ways to lead with that information. Name the tradeoff and choose one. For example, a returning patient who needs the first appointment can start with the next three bookable times. A patient who needs a specific practitioner should see that person's calendar first. Choosing the right starting point matters more than changing the typeface.

## Make the choice visible

- Describe the first viewport in reading order, including the primary action and what moves below it on a phone. For a working tool, keep frequent controls predictable. For a landing page, show what the product does with a concrete example.
- Reuse existing tokens, fonts and components. On a blank canvas define the roles of the type sizes, spacing steps, background, text and accent. Let one element carry the character. Remove any label, decorative border or repeated card that explains nothing.
- Name actions by their result. Match the confirmation to the action. Design the recovery path too: if the slot disappears, keep the selected date and offer the next available times.
- Use motion to clarify a change of state. Keep the interaction understandable with reduced motion and without color cues.

## Review before handoff

For a critique, stop at a recommendation with a short sketch. For an implementation request, build within scope. Check a narrow and wide viewport, keyboard order, visible focus, contrast, long labels and the empty state. Review rendered output if available. If not, mark visual checks as pending.

Report the chosen direction, one generic choice you removed and why, and the checks performed. The linked design case study describes multiple tools together, not a test of this adaptation.
