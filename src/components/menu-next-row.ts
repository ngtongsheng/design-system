/** The row a key moves to, past the rows that cannot be used and around the ends. Undefined when the key moves nothing. */
export function nextRow(key: string, from: number, usable: readonly boolean[]): number | undefined {
  const rows = usable.flatMap((can, row) => (can ? [row] : []));
  switch (key) {
    case "ArrowDown":
      return rows.find((row) => row > from) ?? rows[0];
    case "ArrowUp":
      return rows.findLast((row) => row < from) ?? rows.at(-1);
    case "Home":
      return rows[0];
    case "End":
      return rows.at(-1);
    default:
      return undefined;
  }
}
