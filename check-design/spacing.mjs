// Space between things comes only from the gap of Stack or Grid.

import { cssDeclarations, styleEntries, valueEnd } from "./read-source.mjs";

const CSS_MARGIN = /^margin(?:-(?:top|right|bottom|left|(?:block|inline)(?:-(?:start|end))?))?$/i;
const CSS_GAP = /^(?:grid-)?(?:(?:row|column)-)?gap$/i;
const STYLE_MARGIN = /^margin(?:Top|Right|Bottom|Left|(?:Block|Inline)(?:Start|End)?)?$/;
const STYLE_GAP = /^(?:gap|rowGap|columnGap|gridGap|gridRowGap|gridColumnGap)$/;
/** `0` clears the browser's margin and `auto` places a thing; neither puts a chosen space between two. */
const ZERO_OR_AUTO = /^(?:auto|[-+]?(?:0+(?:\.0*)?|\.0+)(?:[a-z]+|%)?)$/i;
/** Leaves a style out, or clears it: `element.style.gap = ""`. */
const NO_VALUE = /^(?:undefined|(["'`])\1)$/;

const NAMED_GAP = "(?:dots-tight|dots|segments|menu-rows)";
const NAMED_GAP_VALUE = new RegExp(`^${NAMED_GAP}$`);
const NAMED_GAP_TOKEN = new RegExp(`--space-${NAMED_GAP}(?![\\w-])`, "g");
const GAP_VALUE = /(?<![\w$.])gap\s*[:=](?!=)\s*/g;

const instead = (written) => `${written}: use Stack or Grid`;

function addsNoSpace(value) {
  return value
    .replace(/\s*!important\s*$/i, "")
    .trim()
    .split(/\s+/)
    .every((part) => ZERO_OR_AUTO.test(part));
}

const nothing = () => false;

/** `allowsGap` and `allowsMargin` get a value and say whether this file may write it. */
export function cssSpacing(css, allowsGap = nothing, allowsMargin = nothing) {
  return cssDeclarations(css)
    .filter(({ property, value }) =>
      CSS_GAP.test(property)
        ? !allowsGap(value.trim())
        : CSS_MARGIN.test(property) && !addsNoSpace(value) && !allowsMargin(value.trim()),
    )
    .map(({ index, property, written }) => ({ index, value: instead(`${property}: ${written}`) }));
}

/** A number, a string, or a choice between those. */
function scriptAddsNoSpace(written) {
  const choice = written.indexOf("?");
  const values = choice < 0 ? [written] : written.slice(choice + 1).split(":");
  return values.every((value) => {
    const text = value.trim();
    return NO_VALUE.test(text) || addsNoSpace(text.replace(/^(["'`])(.*)\1$/, "$2"));
  });
}

export function scriptSpacing(script) {
  return styleEntries(script)
    .filter(({ key, written }) =>
      STYLE_GAP.test(key) ? !NO_VALUE.test(written) : STYLE_MARGIN.test(key) && !scriptAddsNoSpace(written),
    )
    .map(({ index, key, written }) => ({ index, value: instead(`${key}: ${written}`) }));
}

const libraryOnly = (written) => `${written} belongs to one part of the library: use a gap of 8, 16 or 24`;

/** The tokens behind the named gaps, in CSS or a script. */
export function namedGapTokens(text) {
  return [...text.matchAll(NAMED_GAP_TOKEN)].map(({ 0: name, index }) => ({ index, value: libraryOnly(name) }));
}

/** The named gaps where a script hands one to a `gap`. */
export function namedGaps({ code, strings }) {
  const found = [];
  for (const { 0: key, index } of code.matchAll(GAP_VALUE)) {
    const from = index + key.length;
    const to = valueEnd(code, from);
    for (const { start, end, text } of strings) {
      if (start < from || end > to || !NAMED_GAP_VALUE.test(text)) continue;
      const compared = /[!=]==?\s*$/.test(code.slice(from, start)) || /^\s*[!=]==?/.test(code.slice(end + 1));
      if (!compared) found.push({ index: start, value: libraryOnly(`gap "${text}"`) });
    }
  }
  return found;
}
