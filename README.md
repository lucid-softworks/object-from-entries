# `@lucid-softworks/object-from-entries`

Create an object from readonly string, number, or symbol entries while
preserving literal key/value types. Later duplicates win.

```ts
import { fromEntries } from "@lucid-softworks/object-from-entries";

const value = fromEntries([
  ["ready", true],
  ["count", 2],
] as const);
```
