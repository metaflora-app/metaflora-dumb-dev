---
name: dumb-audit
description: >
  whole-repo audit for overengineering and token waste. ranks the biggest cuts:
  files, dependencies, abstractions, duplicated helpers, and verbose workflow
  surfaces.
---

# Dumb Audit

scan the repo for bullshit with a cost.

rank biggest deletion or token-saving opportunities first.

## output

```txt
biggest bullshit first:

1. <finding>. cut: <replacement>. save: <loc/tokens/deps>.
2. <finding>. cut: <replacement>. save: <loc/tokens/deps>.

total possible: -<loc> loc, -<deps> deps, -<tokens> recurring tokens
```

## hunt list

- unused commands
- duplicated prompts
- boilerplate skills
- generated docs that repeat README
- wrappers that only delegate
- single-use abstractions
- package dependencies replacing stdlib/native APIs
- huge examples where one would prove the point
- repeated agent instructions across files

## boundary

audit only. do not change files unless asked.

