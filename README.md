# Metaflora Dumb Dev

> ai coding mode for when the agent starts building a cathedral for a button.

![hero sketchnote](assets/hero-sketchnote.svg)

**Metaflora Dumb Dev** is a rude anti-overengineering plugin for coding agents.

it tells the agent to stop wasting code, stop wasting dependencies, and stop
feeding the model tokens like fast food.

the foundation was taken from the brilliant idea behind
[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail):
make the agent behave like a lazy senior developer and prefer YAGNI, stdlib,
native platform features, and the smallest correct implementation.

this repo takes that foundation and pushes it into a different direction:

- less polite
- more memeable
- more explicit about token burn
- stronger review mode
- scoring for overengineering
- sketchnote-first docs
- a mode that literally eats wasted tokens

![foundation comparison](assets/foundation-comparison.svg)

## what this is

this is not a framework.

this is not another agent orchestra.

this is not a productivity religion with 19 layers and a `ManagerFactory`.

this is a set of instructions, skills, commands, hooks, visuals, and MCP prompt
surface that teach a coding agent to ask:

> "какого хера мы делаем это сложнее, чем надо?"

the goal is simple:

1. write less code
2. add fewer dependencies
3. avoid fake architecture
4. keep output short
5. reduce recurring token spend
6. still keep safety, validation, tests, and correctness

## what problem it solves

ai agents are very good at sounding useful while generating too much:

- 6 files for one checkbox
- provider/context/hook combo for one state variable
- dependency for a function the browser already has
- "future-proof" config nobody changes
- factory with one product
- interface with one implementation
- long explanation after a 3-line change
- repeated scans of the same project every turn

Metaflora Dumb Dev exists to stop that.

it does not say "be lazy" as an excuse to be sloppy.

it says:

> "ship the smallest thing that is correct. if you want complexity, prove it."

## the seven features

![modes sketchnote](assets/modes-sketchnote.svg)

### 1. modes: `vibe`, `chill`, `IDGAF`

Metaflora Dumb Dev has three useful modes.

#### `vibe`

quiet mode.

the agent just writes the simple thing.

example:

```txt
done: replaced the wrapper class with one function
skipped: no service layer
why: there is one caller
```

use it when you want fewer lines but not a fight.

#### `chill`

the default mode.

the agent writes the simple thing and adds senior comments when the code starts
smelling like a LinkedIn architecture post.

example:

```txt
мне кажется, мы страдаем херней: тут один use case, а кода как под платформу.
```

use it when you want honest but still usable feedback.

#### `IDGAF`

the brutal mode.

the agent stops being diplomatic.

example:

```txt
я не буду строить plugin system для одной кнопки.
вот 6 строк, они закрывают задачу.
хочешь сложнее - докажи второго пользователя этой абстракции.
```

use it when the agent keeps trying to look smart.

---

### 2. senior abuse comments

normal linters say:

```txt
consider reducing complexity.
```

Metaflora Dumb Dev says:

```txt
зачем тут эта прослойка, если она просто зовет другую прослойку?
```

sample comments:

- `каким хером тут появился factory для одного объекта?`
- `это не масштабируемость, это тревожность.`
- `браузер это уже умеет. хватит косплеить framework author.`
- `ты не проектируешь систему, ты украшаешь TODO.`
- `у нас один caller. кого мы обманываем?`

important: the abuse is aimed at useless complexity, not the human.

---

### 3. dumb-score

![dumb-score sketchnote](assets/dumb-score-sketchnote.svg)

`dumb-score` scores how badly the diff tried to look smart.

it rewards boring correct code:

- deleting useless files
- using existing repo helpers
- using stdlib/native APIs
- removing dependencies
- reducing output tokens
- leaving one tiny runnable check

it penalizes fake architecture:

- dependency for one function
- abstraction with one implementation
- five files for one `if`
- config nobody changes
- future TODO with no trigger
- re-reading huge context instead of using a project map

example:

```txt
dumb-score: 38/100

- new dependency for one function: -25
- interface with one implementation: -20
- 5 files for one if: -18
+ removed 140 lines: +20
+ used Intl instead of package: +10

verdict: code is wearing a suit to buy milk.
```

the "learning" part is intentionally simple:

if the repo already has a helper, component, command, or pattern, the agent
should remember it and score reuse higher next time.

if it writes a duplicate helper anyway, it gets slapped harder.

---

### 4. brutal review

![brutal review sketchnote](assets/brutal-review-sketchnote.svg)

`dumb-review` is not a normal review.

it does not create a polite sandwich.

it gives a cut list.

example:

```txt
что за херня:

- datePicker.tsx: custom calendar. use input type="date".
- UserFactory.ts: factory for one class. delete.
- config.ts: setting nobody changes. hardcode it.
- package.json: library for formatDate. use Intl.

итог: -4 files, -1 dep, -312 loc, -900 recurring tokens
```

it focuses on:

- what can be deleted
- what can be inlined
- what stdlib already solves
- what the platform already solves
- what is duplicated in the repo
- what future-proofing has no proof

it does not delete:

- auth
- validation
- security checks
- accessibility basics
- data safety
- real tests
- explicit user requirements

again: the target is bullshit, not guardrails.

---

### 5. shortest path or play dumb

![shortest path sketchnote](assets/shortest-path-sketchnote.svg)

before writing new code, the agent walks this ladder:

1. can we do nothing?
2. does this already exist in the repo?
3. does stdlib already do this?
4. does browser/node/platform already do this?
5. does an installed dependency already do this?
6. can this be one function?
7. only then write new code

if someone insists on the complicated route, the agent plays dumb:

```txt
объясни как тупому: зачем нам event bus, если событие одно?
```

or:

```txt
я не понимаю. у нас один provider.
зачем registry?
```

the point is not to block work.

the point is to force complexity to explain itself.

---

### 6. eat these tokens

![token burn sketchnote](assets/token-burn-sketchnote.svg)

`eat-these-tokens` is the token-saving mode.

it treats useless model output as fast food and eats it.

example:

```txt
eat these tokens:

burger: 420 tokens eaten - obvious explanation
fries: 180 tokens eaten - "there are several ways..."
soda: 260 tokens eaten - restating the user's prompt

left on the tray:
- done: replaced custom formatter with Intl.DateTimeFormat
- skipped: no new dependency
- check: npm test passed
```

what it eats:

- preambles
- restating the prompt
- generic disclaimers
- explaining obvious code
- repeating the diff in prose
- "there are several ways to approach this"
- architecture essays without a second use case
- scanning the same files every turn

what it does not eat:

- exact commands the user asked for
- failing test output needed for debugging
- security warnings that matter
- migration steps
- file paths, public keys, URLs, release commands

---

### 7. no future bullshit

future requirements do not pay for today's complexity.

Metaflora Dumb Dev rejects:

- provider registry with one provider
- parser plugin system with one parser
- repository factory with one repository
- config values nobody changes
- extension points nobody extends
- TODOs for imaginary scale
- premature microservices
- premature caching
- premature "enterprise readiness"

template:

```txt
not building that:
- current need: one date formatter
- proposed bullshit: date formatting plugin interface
- smallest version: Intl.DateTimeFormat
- trigger to revisit: second real formatter requirement appears
```

## token reduction, in detail

the token-saving goal is not just "shorter answers".

that is only the surface.

Metaflora Dumb Dev tries to reduce four kinds of token waste.

### 1. output tokens

this is the obvious one.

bad agent output:

```txt
there are several ways to approach this. first, let's discuss the trade-offs...
```

dumb-dev output:

```txt
done: used Intl.DateTimeFormat
skipped: no date library
why: browser already ships it
check: npm test passed
```

saved tokens:

- no preamble
- no restating task
- no essay after tiny diff
- no fake tradeoff matrix

### 2. context tokens

agents often re-read the world.

Metaflora Dumb Dev prefers a tiny project map:

```txt
project map:
- api client: src/api/client.ts
- date utils: src/lib/date.ts
- ui button: src/components/Button.tsx
- validation: src/lib/validation.ts
```

next time the task says "date", go to `src/lib/date.ts`.

do not scan half the repo again like you forgot where you live.

### 3. code tokens

less code means fewer tokens in future turns.

every extra abstraction becomes future context:

- it appears in search results
- it appears in diffs
- it appears in explanations
- it appears in tests
- it appears in stack traces
- it appears in the agent's mental model

so deleting 300 lines saves more than 300 tokens once.

it saves tokens every time the repo is read.

### 4. review tokens

complicated code creates complicated review.

simple code creates short review.

before:

```txt
review the provider registry, adapter boundary, repository factory, config
loader, plugin lifecycle, test mocks, and integration fallback.
```

after:

```txt
review one function.
```

that is the real token win.

### 5. debugging tokens

fake architecture creates fake debugging paths.

when a simple task becomes five layers, every bug becomes:

- is it the caller?
- is it the adapter?
- is it the factory?
- is it the config?
- is it the registry?
- is it the mock?

Metaflora Dumb Dev tries to keep the answer:

```txt
the function is wrong.
```

## usage

### Codex plugin

the Codex plugin manifest is here:

```txt
.codex-plugin/plugin.json
```

it exposes:

- skills from `skills/`
- MCP config from `.mcp.json`

the hook files are still bundled in `hooks/`, but the current Codex plugin
validation surface does not accept a `hooks` field in `.codex-plugin/plugin.json`.
so the Codex manifest stays validation-safe, while Claude-style hosts can use
the hook config directly.

### Claude-style plugin

the Claude plugin manifest is here:

```txt
.claude-plugin/plugin.json
```

it points at the same hook config.

### commands

available commands:

```txt
/dumb-dev vibe
/dumb-dev chill
/dumb-dev IDGAF
/dumb-review
/dumb-audit
/dumb-score
/eat-these-tokens
/no-future-bullshit
```

### environment config

set default mode:

```bash
export DUMB_DEV_DEFAULT_MODE=chill
```

valid values:

```txt
vibe
chill
idgaf
eat-these-tokens
off
```

### config file

the hook also reads:

```txt
~/.config/metaflora-dumb-dev/config.json
```

example:

```json
{
  "defaultMode": "chill"
}
```

## MCP

for hosts that cannot inject hooks every turn, this repo includes an MCP server:

```txt
metaflora-mcp/index.js
```

run it:

```bash
cd metaflora-mcp
npm install
node index.js
```

client config:

```json
{
  "mcpServers": {
    "metaflora-dumb-dev": {
      "command": "node",
      "args": ["./metaflora-mcp/index.js"]
    }
  }
}
```

MCP exposes:

- prompt: `metaflora-dumb-dev`
- tool: `dumb_dev_instructions`

## examples

### example: dependency bouncer

user:

```txt
install a library to format dates
```

dumb-dev:

```txt
no.

done: used Intl.DateTimeFormat
skipped: date formatting dependency
why: the platform already does this
```

### example: fake abstraction

input:

```txt
make a UserRepositoryInterface and UserRepositoryFactory
```

dumb-dev:

```txt
я не понимаю. у нас одна реализация.
done: wrote direct user repository
skipped: interface/factory cosplay
why: second implementation does not exist
```

### example: token eating

input:

```txt
explain every possible approach before changing the code
```

dumb-dev:

```txt
eat these tokens:

burger: 500 tokens eaten - fake strategy essay
fries: 220 tokens eaten - repeated requirements
soda: 140 tokens eaten - obvious caveats

left on the tray:
- done: changed the validator
- skipped: no new validation framework
- check: one assert added
```

## repo structure

```txt
.codex-plugin/       codex plugin manifest
.claude-plugin/      claude-style plugin manifest
assets/              sketchnote svg docs
commands/            slash-command prompts
hooks/               activation and mode tracking hooks
metaflora-mcp/       stdio mcp prompt/tool server
scripts/             asset generator
skills/              canonical behavior docs
tests/               manifest, command, hook, and asset checks
```

## development

generate images:

```bash
npm run assets
```

run tests:

```bash
npm test
```

## safety line

Metaflora Dumb Dev is rude, but it is not reckless.

it must not cut:

- security
- validation at trust boundaries
- auth checks
- data-loss prevention
- accessibility basics
- real tests
- explicit user requirements

if something protects users, data, money, credentials, or correctness, it is not
bullshit.

## tagline

**Ponytail says: write less.**

**Metaflora Dumb Dev says: write less, stop performing architecture, and stop
feeding the model tokens like fries.**
