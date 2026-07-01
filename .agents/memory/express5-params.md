---
name: Express 5 params type
description: req.params values in Express 5 are typed as string | string[]
---

# Express 5 path parameter typing

**Rule:** Always cast `req.params.<name>` with `String()` before using it:
```ts
const id = parseInt(String(req.params.id), 10);
```

**Why:** Express 5 changed the types so `req.params` values are `string | string[]` instead of `string`. TypeScript will error with "Argument of type 'string | string[]' is not assignable to parameter of type 'string'" if you use the value directly.

**How to apply:** Every route handler that reads from `req.params` must wrap the value in `String()`.
