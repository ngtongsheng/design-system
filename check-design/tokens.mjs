const CSS_TOKEN = /(?:(?<=^|[{};])\s*(?=--[\w-]+\s*:)|@property\s+)(--[\w-]+)/g;
const SCRIPT_TOKEN = /^--[\w-]+$/;
/** A `var()` with a fallback works without a declaration, so it is not matched. */
const TOKEN_USE = /var\(\s*(--[\w-]+)\s*\)/g;

export function cssTokens({ bare }) {
  return [...bare.matchAll(CSS_TOKEN)].map((match) => match[1]);
}

/** Names that a script sets, as in `style={{ "--share": share }}`. */
export function scriptTokens({ strings }) {
  return strings.map(({ text }) => text).filter((text) => SCRIPT_TOKEN.test(text));
}

export function undeclaredTokens(text, declared) {
  return [...text.matchAll(TOKEN_USE)]
    .filter((use) => !declared.has(use[1]))
    .map((use) => ({
      index: use.index,
      value: `${use[1]} is declared nowhere: declare it, correct the name or give a fallback`,
    }));
}
