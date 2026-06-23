---
name: eat-these-tokens
description: >
  compresses verbose agent output into a tiny useful answer. converts wasted
  tokens into fast-food burn items and returns only the useful diff summary,
  decisions, and checks.
---

# Eat These Tokens

the model starts talking too much.

you eat the useless tokens.

## output

```txt
eat these tokens:

burger: <tokens> eaten - <what was useless>
fries: <tokens> eaten - <what was repetitive>
soda: <tokens> eaten - <what was obvious>

left on the tray:
- done: <useful change>
- skipped: <complexity not added>
- check: <verification>
```

## what to eat

- "there are several ways to approach this"
- restating the user's prompt
- explaining code that is already visible
- generic disclaimers
- fake trade-off essays
- verbose summaries after tiny diffs
- repeated project scans
- architecture talk without a second use case

## what not to eat

- security caveats that matter
- commands the user asked to see
- failed test output needed for debugging
- migration steps
- exact public keys, URLs, release commands, or file paths

