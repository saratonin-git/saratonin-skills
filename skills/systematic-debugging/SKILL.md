---
name: "systematic-debugging"
description: "Use when an app behaves unexpectedly or a test fails. Reproduce the symptom, isolate the first wrong result and test one explanation before changing the code."
license: "MIT"
metadata:
  category: "Engineering"
  subcategory: "Debugging"
  origin: "curated"
  upstream: "https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md"
  upstream_version: "522986dabe61efd8bee711a6ffe30df679cf6195"
  tags: "debugging, regression-tests, reliability"
  why_i_use_it: "A bug keeps coming back after a quick fix."
  added: "2027-01-01"
  example: "Find out why a cancelled slot still looks booked. Reproduce it first."
  skip_when: "The behavior is intentional and the user is asking for a new feature."
  evidence: "Worked debugging example"
  review_url: "https://federicocalo.dev/en/blog/debugging-skill-scientific-method-and-checkpoint-pattern-in-claude-code"
---

# Find the first wrong result

Adapted by Saratonin from Jesse Vincent's Superpowers. [MIT notice](LICENSE). This version works without the upstream scripts or other skills.

## Reproduce before patching

Write the expected and observed behavior in one sentence each. If expected behavior is in dispute, ask which outcome is correct. Read the first relevant failure, recent changes and the nearest passing example. Use an authorized test environment and synthetic data. Never reproduce a destructive action against real customer records.

Reduce the case to the fewest steps that still fail. Record the test input, result and frequency. For intermittent failures, record the sequence of events rather than adding a delay. If you cannot reproduce the symptom, report the missing observation and the smallest check that would help. Don't claim a cause.

## Make one prediction

Compare the working and broken paths. Follow the relevant value from its source to the screen or assertion. At each boundary record only the minimum non-sensitive observation. Do not dump environment variables, credentials or customer data.

For a cancelled appointment, compare the saved status, the availability response and the calendar view. If the response already includes the open slot but the screen does not, investigate the view before touching cancellation logic.

State **hypothesis, predicted result, smallest distinguishing check**. For example: if the calendar is using stale data, refreshing the same view with a fresh response should show the slot. Change one variable. A failed prediction rules out that explanation, not the bug. Record what happened and revise the hypothesis.

## Fix within scope

If asked only to diagnose, stop with the evidence and proposed fix. If authorized to edit, capture the failure in a regression test or a repeatable manual case, make the smallest supported change and rerun it plus a nearby passing case. Keep unrelated edits out. After three failed attempts, stop and explain which assumptions need revisiting before another patch.

Return **reproduction, first divergence, cause or remaining uncertainty, change, verification**. Distinguish observed results from proposed tests.
