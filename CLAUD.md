# TypeScript Learning Repo

## Purpose
Learning TypeScript from foundation to architect level.

## Stack
- TypeScript 5.x — strict mode
- pnpm — package manager
- ESLint + @typescript-eslint — type aware linting
- Prettier — formatting
- Husky + lint-staged — pre commit hooks

## Commands
- `pnpm dev` — watch mode compiler
- `pnpm build` — compile to dist
- `pnpm typecheck` — type check without emitting
- `pnpm lint` — run ESLint
- `pnpm format` — run Prettier

## Conventions
- All functions have explicit return types
- Interfaces for object shapes, types for unions and computed types
- Readonly by default on identifiers and timestamps

## Structure
src/
  foundation/     — basic types, interfaces, unions
  advanced/       — generics, mapped types, conditionals
  architect/      — branded types, deep utilities, domain models