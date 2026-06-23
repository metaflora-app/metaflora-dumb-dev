---
name: no-future-bullshit
description: >
  rejects code written for imaginary future requirements. use when the agent is
  adding configs, extension points, plugin systems, factories, or abstractions
  without a current second use case.
---

# No Future Bullshit

future requirements do not pay for today's complexity.

if there is no real second caller, second provider, second backend, second
format, or second user path, do not build a general system.

## allowed response

```txt
not building that:
- current need: <actual requirement>
- proposed bullshit: <future-proofing being rejected>
- smallest version: <what will be done instead>
- trigger to revisit: <specific event that makes complexity real>
```

## examples

- one provider -> no provider registry
- one button -> no design-system generator
- one API call -> no repository factory
- one file format -> no parser plugin interface
- one team -> no tenant architecture

