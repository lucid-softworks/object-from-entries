import { describe, expect, expectTypeOf, it } from "vitest";

import { fromEntries } from "../src/index.js";

describe("fromEntries", () => {
  it("preserves literal keys and value types", () => {
    const symbol = Symbol("value");
    const result = fromEntries([
      ["name", "Ada"],
      [symbol, 42],
    ] as const);

    expect(result).toEqual({ name: "Ada", [symbol]: 42 });
    expectTypeOf(result).toEqualTypeOf<{
      name: "Ada";
      [symbol]: 42;
    }>();
  });

  it("uses the last duplicate and safely creates prototype-like keys", () => {
    const result = fromEntries([
      ["value", 1],
      ["value", 2],
      ["__proto__", 3],
    ]);

    expect(result.value).toBe(2);
    expect(Object.hasOwn(result, "__proto__")).toBe(true);
    expect(result.__proto__).toBe(3);
  });
});
