import { styleEntries } from "./read-source.mjs";

const LENGTH = /(?<![\w#.-])-?(?:\d*\.)?\d+(?:px|rem|em)(?![\w-])/gi;
/** In a script a length may also follow a placeholder, as in `${size}px`. */
const SCRIPT_LENGTH = /(?:(?<![\w#.-])-?(?:\d*\.)?\d+|(?<=\}))(?:px|rem|em)(?![\w-])/gi;
/** `0px` is no size of the design, and `calc()` and `min()` need the unit. */
const ZERO_LENGTH = /^-?[0.]+[a-z]/i;
/** `setProperty("--name", \`${measured}px\`)` hands CSS a size found while the app runs. */
const MEASURED_VALUE = /^\$\{[^}]*\}px$/;
const PROPERTY_SETTER = /\.setProperty\(\s*(["'`])--[\w-]+\1\s*,\s*$/;
/** React adds px to a bare number in a style, except for these. `fontSize` is left to the font rule. */
const UNITLESS = new Set([
  "animationIterationCount",
  "aspectRatio",
  "columnCount",
  "fillOpacity",
  "flex",
  "flexGrow",
  "flexShrink",
  "fontSize",
  "fontWeight",
  "gridColumn",
  "gridColumnEnd",
  "gridColumnStart",
  "gridRow",
  "gridRowEnd",
  "gridRowStart",
  "lineHeight",
  "opacity",
  "order",
  "scale",
  "strokeOpacity",
  "tabSize",
  "zIndex",
]);
const NONZERO_NUMBER = /(?<![\w$.])(?!0+(?:\.0*)?(?![\d.]))(?:\d*\.)?\d+/;

/** px, rem and em in the whole file, so that a length in an at-rule counts too. */
export function cssLengths({ bare }) {
  return [...bare.matchAll(LENGTH)]
    .filter(([length]) => !ZERO_LENGTH.test(length))
    .map(({ 0: value, index }) => ({ index, value }));
}

/** Lengths in strings, and bare numbers in style objects, which React turns into px. */
export function scriptLengths(script) {
  const found = styleEntries(script)
    // A nested object is read through its own keys.
    .filter(({ key, value }) => !UNITLESS.has(key) && !value.startsWith("{") && NONZERO_NUMBER.test(value))
    .map(({ index, key, value }) => ({ index, value: `${key}: ${value}` }));
  for (const { start, text } of script.strings) {
    if (MEASURED_VALUE.test(text) && PROPERTY_SETTER.test(script.code.slice(0, start))) continue;
    for (const length of text.matchAll(SCRIPT_LENGTH)) {
      if (!ZERO_LENGTH.test(length[0])) found.push({ index: start + 1 + length.index, value: length[0] });
    }
  }
  return found;
}
