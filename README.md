# eve PI Agents Example

Example `eve` agents using `@balasivagn/eve-pi`.

This repo has two agents:

```txt
agents/pi-runner  PI as the coding-agent runner
agents/pi-model   PI as the model provider inside eve's tool loop
```

## Install

```sh
pnpm install
```

The local example links to:

```txt
../eve/packages/eve
../eve-pi
```

That means it uses your local eve fork with the custom runner hook and your
local `eve-pi` package.

## Runner Agent

Use this when PI should own the coding loop, tools, and session.

```sh
pnpm eval:runner
```

The agent uses:

```ts
runner: piRunner({
  provider: "openai-codex",
  model: "gpt-5.3-codex-spark",
})
```

## Model Agent

Use this when eve should own the agent/tool loop and PI should only provide the
model call.

```sh
pnpm eval:model
```

The agent uses:

```ts
model: piModel({
  models,
  model: getBuiltinModel("openai-codex", "gpt-5.3-codex-spark"),
})
```

This path depends on PI's model/auth layer from `@earendil-works/pi-ai`.
