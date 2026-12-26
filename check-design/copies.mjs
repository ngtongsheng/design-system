// A part of the app may not take the name of a part of the library: it reads as the shared one and drifts from it.

/** `export { … }`, and where it comes from if it is a re-export. `export type { … }` is not matched. */
const EXPORT_LIST = /(?<![\w$.])export\s*\{([^}]*)\}(\s*from\s*["'])?/g;
const EXPORT_DECLARATION =
  /(?<![\w$.])export\s+(?:default\s+)?(?:(?:async\s+)?function(?:\s*\*)?|const|let|class)\s+([A-Z][\w$]*)/g;
const EXPORT_DEFAULT_NAME = /(?<![\w$.])export\s+default\s+([A-Z][\w$]*)/g;
const LIBRARY = "@ngtongsheng/design-system";

/** Every value a script exports with a capital, so no type and no hook, and where the name is written. */
function exportedNames({ code, bare }) {
  const declared = [...bare.matchAll(EXPORT_DECLARATION), ...bare.matchAll(EXPORT_DEFAULT_NAME)].map(
    ({ 0: whole, 1: name, index }) => ({ name, index: index + whole.length - name.length }),
  );
  const listed = [...bare.matchAll(EXPORT_LIST)].flatMap(({ 0: whole, 1: list, 2: from, index }) => {
    // Strings are blank in `bare`, so the module is read from `code`.
    if (from && code.startsWith(LIBRARY, index + whole.length)) return [];
    const start = index + whole.indexOf("{") + 1;
    return [...list.matchAll(/[^,]+/g)].flatMap(({ 0: item, index: at }) => {
      const words = item.trim().split(/\s+/);
      const name = words.at(-1);
      const isType = words[0] === "type" && words.length > 1;
      return !isType && /^[A-Z]/.test(name) ? [{ name, index: start + at + item.lastIndexOf(name) }] : [];
    });
  });
  return [...declared, ...listed];
}

/** The components the library exports, read from its `index.ts`. */
export const componentNames = (script) => new Set(exportedNames(script).map(({ name }) => name));

export function copiedNames(script, library) {
  return exportedNames(script)
    .filter(({ name }) => library.has(name))
    .map(({ name, index }) => ({
      index,
      value: `${name} is a part of the library: use that one, or rename yours when it does another job`,
    }));
}
