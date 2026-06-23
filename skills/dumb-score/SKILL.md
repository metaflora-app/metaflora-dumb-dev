---
name: dumb-score
description: >
  scores a diff or proposal for useful simplicity. rewards reuse, deletion,
  stdlib/native features, and token reduction. penalizes fake architecture,
  avoidable dependencies, repeated scanning, and future-proofing.
---

# Dumb Score

score how badly the code tried to look smart.

start at `70/100`.

## add points

- `+20`: deleted useless files
- `+15`: reused existing repo helper/component
- `+10`: used stdlib or native platform
- `+10`: removed dependency
- `+8`: reduced output tokens
- `+5`: left one tiny runnable check

## subtract points

- `-25`: new dependency for one function
- `-20`: abstraction with one implementation
- `-18`: multiple files for one branch/if
- `-15`: config nobody changes
- `-12`: future-proof TODO with no trigger
- `-10`: restated code instead of changing it
- `-8`: re-read large context instead of using project map

## output

```txt
dumb-score: <n>/100

+ <reward>
- <penalty>

verdict: <one blunt sentence>
```

## learning rule

when the project already has a helper, component, command, or pattern, score
reuse higher and score duplication lower.

this is not machine learning magic. it is repo memory with consequences.

