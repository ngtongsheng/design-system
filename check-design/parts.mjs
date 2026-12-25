const RAW_CONTROL = /<(?:button|input|select|textarea|dialog|progress)(?![\w.:-])/g;
const SELECTOR = /[^{};]+(?=\{)/g;
const CLASS_NAME = /\.(-?[_a-z][\w-]*)/gi;

/** Form controls that a part stands for. */
export function rawControls({ code }) {
  return [...code.matchAll(RAW_CONTROL)].map(({ 0: control, index }) => ({ index, value: `${control}>` }));
}

/** Selectors for classes with this prefix, `[class^="ui-"]` and the like too. */
export function selectorsOf(prefix, { code, bare }) {
  const byClass = new RegExp(`\\.${prefix}[\\w-]*`, "g");
  // Read with strings kept.
  const byAttribute = new RegExp(`\\[\\s*class\\s*[~|^$*]?=\\s*["']?[^\\]]*?\\b${prefix}[^\\]]*\\]`, "g");
  return [...bare.matchAll(byClass), ...code.matchAll(byAttribute)].map(({ 0: value, index }) => ({ index, value }));
}

/** Classes in selectors that start with none of the prefixes. */
export function classesWithout(prefixes, { bare }) {
  const found = [];
  for (const selector of bare.matchAll(SELECTOR)) {
    // At-rules have dots of their own, as in `@layer a.b`.
    if (selector[0].trimStart().startsWith("@")) continue;
    for (const { 0: value, 1: name, index } of selector[0].matchAll(CLASS_NAME)) {
      if (!prefixes.some((prefix) => name.startsWith(prefix))) found.push({ index: selector.index + index, value });
    }
  }
  return found;
}
