export type Entry = readonly [PropertyKey, unknown];

export type ObjectFromEntries<TEntries extends readonly Entry[]> = {
  [TEntry in TEntries[number] as TEntry[0]]: TEntry[1];
};

/** Create a precisely typed object from string, number, or symbol entries. */
export function fromEntries<const TEntries extends readonly Entry[]>(
  entries: TEntries,
): ObjectFromEntries<TEntries> {
  return Object.fromEntries(entries) as ObjectFromEntries<TEntries>;
}
