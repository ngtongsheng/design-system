import { cssDeclarations, valueEnd } from "./read-source.mjs";

const TOKEN_OR_KEYWORD = /^(?:var\(--[\w-]+\)|inherit|initial|unset|revert)(?:\s*!important)?$/;
const SCRIPT_FONT_KEY = /(?<![\w-])(fontSize|fontFamily|font-size|font-family|font)["']?\s*[:=](?!=)\s*/g;

/** Font sizes and families that are not a token. */
export function cssFonts(css) {
  return cssDeclarations(css)
    .filter(({ property, value }) => {
      if (property === "font") return /\d(?:px|pt|r?em|%)/.test(value);
      return (property === "font-size" || property === "font-family") && !TOKEN_OR_KEYWORD.test(value.trim());
    })
    .map(({ index, property, written }) => ({ index, value: `${property}: ${written}` }));
}

export function scriptFonts({ code }) {
  const found = [];
  for (const key of code.matchAll(SCRIPT_FONT_KEY)) {
    const from = key.index + key[0].length;
    const value = code.slice(from, valueEnd(code, from)).trim();
    const bare = value.replace(/var\(--[\w-]+\)|inherit|initial|unset|revert/g, "");
    const own =
      key[1] === "font"
        ? /\d(?:px|pt|r?em|%)/.test(bare)
        : /\d/.test(bare) || /["'`][^"'`{}]*[a-z][^"'`]*["'`]/i.test(bare.replace(/===?\s*(["'])[^"']*\1/g, ""));
    if (own) found.push({ index: key.index, value: `${key[1]}: ${value}` });
  }
  return found;
}
