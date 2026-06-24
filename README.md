# jest-typescript-examples

Minimal TypeScript + Jest setup using Babel for transpilation.

Based on the [official Jest TypeScript example](https://github.com/jestjs/jest/tree/main/examples/typescript).

## Setup

```sh
yarn install
```

## Run tests

```sh
yarn test
```

## How it works

- **Babel** transpiles TypeScript via `@babel/preset-typescript` — no `tsc` step needed to run tests
- **`tsconfig.json`** is still included for editor support and type checking (`tsc --noEmit`)
- Tests live in `src/__tests__/`
