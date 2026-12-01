---
title: Making impossible states unrepresentable in TypeScript
excerpt: Three optional fields can describe eight situations when only three are real. Discriminated unions let the compiler rule out the rest.
date: 2026-11-30
category: web-development
tags: [TypeScript, React]
status: draft
origin: ai-assisted
sources:
  - title: "TypeScript Handbook: Narrowing"
    url: https://www.typescriptlang.org/docs/handbook/2/narrowing.html
    publisher: TypeScript
---

Data fetching code often starts with a type like this one.

```ts
type Request<T> = {
  loading: boolean
  data?: T
  error?: Error
}
```

## The states you did not mean

A request is loading, has succeeded, or has failed. That is three states. The type above allows eight, including loading with an error attached, and finished with neither data nor error. Every component that reads it has to decide what those mean.

## One field that decides

A discriminated union lists only the states that exist.

```ts
type Request<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: Error }
```

Now `data` exists only when `status` is `"success"`. Checking the status narrows the type, so there is no optional chaining left to write.

```tsx
function PatientList({ request }: { request: Request<string[]> }) {
  switch (request.status) {
    case "loading":
      return <p>Loading patients</p>
    case "error":
      return <p>{request.error.message}</p>
    case "success":
      return <ul>{request.data.map((name) => <li key={name}>{name}</li>)}</ul>
  }
}
```

## Letting the compiler find the gaps

Add a helper that accepts `never`, and call it in the default branch. If someone later adds a fourth status, every switch that ignores it stops compiling.

```ts
function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`)
}
```
