# TypeScript Interview Preparation Guide

A comprehensive, interview-ready TypeScript learning repository organized from foundational to advanced concepts. Each section is mapped to working code examples.

## Quick Links to Concepts

### Foundation Level 🎯
Start here if you're new to TypeScript or need to refresh basics before an interview.

| Concept | Interview Focus | Example Code |
|---------|-----------------|--------------|
| **Basic Types** | What are primitive types in TS? How do `any` and `unknown` differ? | [01-basic-types.ts](src/1.%20foundation/01-basic-types.ts) |
| **Interface vs Type** | When do you use interface vs type alias? Can types be merged? | [02-interface-vs-type.ts](src/1.%20foundation/02-interface-vs-type.ts) |
| **Optional & Readonly** | How to handle optional properties? Why use readonly? | [03-optional-readonly.ts](src/1.%20foundation/03-optional-readonly.ts) |
| **Unions & Intersections** | Difference between union (`\|`) and intersection (`&`)? | [04-unions-intersections.ts](src/1.%20foundation/04-unions-intersections.ts) |
| **Enums** | What are enums? When to use string vs numeric enums? Pitfalls? | [05-enums.ts](src/1.%20foundation/05-enums.ts) |
| **Utility Types** | What built-in utility types exist? `Partial`, `Pick`, `Omit`, `Record`? | [06-utility-types.ts](src/1.%20foundation/06-utility-types.ts) |

#### Foundation Interview Questions
- "Explain the difference between `interface` and `type`"
- "What's the problem with `any`? Why is `unknown` safer?"
- "How do you make a property optional in TypeScript?"
- "What happens if you have two `interface` declarations with the same name?"

---

### Advanced Level 🚀
Master these concepts to stand out in senior-level interviews.

| Concept | Interview Focus | Example Code |
|---------|-----------------|--------------|
| **Generics** | How do generics work? What are constraints and default types? | [01-generics.ts](src/2.%20advance/01-generics.ts) |
| **Advanced Utilities** | What are `Exclude`, `Extract`, `NonNullable`? Building custom utility types? | [02-advanced-utilities.ts](src/2.%20advance/02-advanced-utilities.ts) |
| **Type Guards** | What are type guards? `typeof`, `instanceof`, custom predicates? | [03-type-guards.ts](src/2.%20advance/03-type-guards.ts) |
| **Mapped Types** | How do you transform types dynamically? `keyof`, mapped types, conditional types? | [04-mapped-types.ts](src/2.%20advance/04-mapped-types.ts) |

#### Advanced Interview Questions
- "Write a generic function that works with arrays and returns the first element"
- "Create a utility type that makes all properties of an object optional"
- "What's the difference between `typeof` and `instanceof` in type guards?"
- "Explain how mapped types work with a concrete example"
- "What are conditional types? How would you use them?"

---

### Architecture Level 🏗️
Design patterns and advanced typing strategies for building scalable systems.

| Concept | Interview Focus | Example Code |
|---------|-----------------|--------------|
| **Preventing Illegal State** | How to use types to prevent invalid states? Branded types? Strong typing patterns? | [01-prevent-Illegal-state.ts](src/3.%20architecture/01-prevent-Illegal-state.ts) |
| **Bullets** | *(Content TBD)* | [02-bullets.ts](src/3.%20architecture/02-bullets.ts) |

#### Architecture Interview Questions
- "How can you use the type system to prevent invalid program states?"
- "What's a branded type? Why would you use one?"
- "Design a type system for a state machine with only valid transitions"

---

### Practice Exercises 💡
Apply your knowledge to real-world scenarios.

| Exercise | Difficulty |
|----------|------------|
| [Exercise 1](src/exercise/1.ts) | ⭐ Beginner |
| [Exercise 2](src/exercise/2.ts) | ⭐⭐ Intermediate |
| [Exercise 3](src/exercise/3.ts) | ⭐⭐⭐ Advanced |
| [Exercise 4](src/exercise/4.ts) | ⭐⭐⭐⭐ Expert |

---

## Interview Preparation Strategy

### Phase 1: Foundation (30-45 minutes)
- Review basic types and understand `any` vs `unknown`
- Know when to use `interface` vs `type`
- Understand optional chaining, readonly, and common patterns
- **Expected**: Answer questions about primitive types and basic type definitions

### Phase 2: Advanced (45-60 minutes)
- Master generics and their constraints
- Learn to build utility types
- Understand type guards and narrowing
- Get comfortable with mapped and conditional types
- **Expected**: Write generic functions, transform types, implement type-safe patterns

### Phase 3: Architecture (30 minutes)
- Learn how to prevent invalid states with types
- Review real-world patterns
- **Expected**: Design type systems, discuss trade-offs, explain patterns

### Phase 4: Practice (30+ minutes)
- Work through exercises
- Time yourself on coding challenges
- Explain your solutions out loud

---

## Quick Reference: Common Interview Patterns

### Pattern: Type-Safe API Response
```typescript
interface ApiResponse<T> {
  data: T;
  status: number;
  error?: string;
}

function parseResponse<T>(response: unknown): ApiResponse<T> {
  // implementation
}
```

### Pattern: Union Type Discrimination
```typescript
type Result<T> = { success: true; data: T } | { success: false; error: string };

function handle<T>(result: Result<T>) {
  if (result.success) {
    console.log(result.data); // ✅ T is narrowed
  } else {
    console.log(result.error); // ✅ error is narrowed
  }
}
```

### Pattern: Conditional Types
```typescript
type IsString<T> = T extends string ? true : false;
type A = IsString<"hello">; // true
type B = IsString<42>;       // false
```

---

## Development Setup

### Commands
- `pnpm dev` — Watch mode TypeScript compiler
- `pnpm build` — Compile to dist folder
- `pnpm typecheck` — Type check without emitting
- `pnpm lint` — ESLint with TypeScript support
- `pnpm format` — Format with Prettier

### Stack
- TypeScript 5.x (strict mode)
- ESLint + @typescript-eslint
- Prettier for formatting
- Husky + lint-staged for pre-commit hooks

### Conventions
- All functions have explicit return types
- Use `interface` for object shapes, `type` for unions and computed types
- Mark identifiers as `readonly` by default
- Strict mode enabled for maximum type safety

---
**Last Updated**: May 19, 2026  
**Status**: Active Learning Repository
