// Reads CSS, TS and TSX as text. Every result keeps the offsets of the source, so a rule can name the line.

const CSS_DECLARATION = /(?<=^|[{};])(\s*)([-\w]+)\s*:([^{};]*)(?=[;}]|$)/g;
const STYLE_OBJECT = /(?<![\w-])style=\{|:[^=;{}()]*\bCSSProperties\b[^={;]*=\s*\{/g;
/** The end of `{…} satisfies CSSProperties`, which may also name a type around it, such as a Record. */
const STYLE_SATISFIES = /(?<=\})\s*(?:as\s+const\s+)?satisfies\s[^:;={}()]*\bCSSProperties\b/g;
/** `element.style.marginTop = `, and `+=` and its like, but no comparison. */
const STYLE_ASSIGNMENT = /(?<=\.style\.)([a-zA-Z]+)\s*(?:[-+*/]|\|\||&&|\?\?)?=(?![=>])\s*/g;
/** A key, or the short form of `{ gap: gap }`. */
const STYLE_KEY = /(?<=[{,]\s*)([a-zA-Z]+)\s*(?=[:,}])/g;

const blank = (text) => text.replace(/[^\n]/g, " ");
export const blankNames = (text) => text.replace(/--[\w-]+/g, blank);
export const blankUrls = (text) => text.replace(/url\([^)]*\)/g, blank);

/** Blanks comments, keeping offsets, and lists the string literals. */
function read(source, isCss) {
  const strings = [];
  let code = "";
  let at = 0;
  while (at < source.length) {
    const char = source[at];
    const pair = source.slice(at, at + 2);
    if (pair === "/*" || (pair === "//" && !isCss)) {
      const close = pair === "/*" ? source.indexOf("*/", at + 2) : source.indexOf("\n", at);
      const end = close < 0 ? source.length : close + (pair === "/*" ? 2 : 0);
      code += blank(source.slice(at, end));
      at = end;
      continue;
    }
    const end = char === '"' || char === "'" || char === "`" ? closingQuote(source, at) : -1;
    if (end < 0) {
      code += char;
      at += 1;
      continue;
    }
    strings.push({ start: at, end, text: source.slice(at + 1, end) });
    code += source.slice(at, end + 1);
    at = end + 1;
  }
  return { code, strings };
}

/** -1 for a quote with no partner, such as an apostrophe in JSX text. */
function closingQuote(source, open) {
  const quote = source[open];
  for (let at = open + 1; at < source.length; at++) {
    if (source[at] === "\\") at += 1;
    else if (source[at] === quote) return at;
    else if (source[at] === "\n" && quote !== "`") return -1;
  }
  return -1;
}

/**
 * Where the value that starts at `start` ends: after a quoted or braced JSX attribute, otherwise at the next `,` `;`
 * `>` or line end outside brackets and quotes.
 */
export function valueEnd(code, start) {
  const attribute = /["'`{]/.test(code[start]);
  let depth = 0;
  for (let at = start; at < code.length; at++) {
    const char = code[at];
    if (char === '"' || char === "'" || char === "`") {
      const close = closingQuote(code, at);
      if (close >= 0) at = close;
    } else if (char === "{" || char === "(" || char === "[") depth += 1;
    else if (char === "}" || char === ")" || char === "]") {
      if (depth === 0) return at;
      depth -= 1;
    } else if (depth === 0 && /[,;>\n]/.test(char)) return at;
    if (attribute && depth === 0) return at + 1;
  }
  return code.length;
}

/** Where what starts at `start` ends: the next unmatched closing bracket, or one of `separators` outside brackets. */
function expressionEnd(code, start, separators = "") {
  let depth = 0;
  for (let at = start; at < code.length; at++) {
    const char = code[at];
    if (char === "{" || char === "(" || char === "[") depth += 1;
    else if (char === "}" || char === ")" || char === "]") {
      if (depth === 0) return at;
      depth -= 1;
    } else if (depth === 0 && separators.includes(char)) return at;
  }
  return code.length;
}

function blankStrings(code, strings) {
  let bare = code;
  for (const { start, end } of strings) {
    bare = bare.slice(0, start + 1) + blank(bare.slice(start + 1, end)) + bare.slice(end);
  }
  return bare;
}

/** CSS without comments (`code`), and without strings and urls too (`bare`). */
export function readCss(source) {
  const { code, strings } = read(source, true);
  return { code, bare: blankUrls(blankStrings(code, strings)) };
}

/** A script without comments (`code`), its string literals, and the code with those emptied (`bare`). */
export function readScript(source) {
  const { code, strings } = read(source, false);
  return { code, strings, bare: blankStrings(code, strings) };
}

/** Every `property: value` of a stylesheet. */
export function cssDeclarations({ code, bare }) {
  return [...bare.matchAll(CSS_DECLARATION)].map(([whole, lead, property, value], at, all) => {
    const index = all[at].index;
    const valueIndex = index + whole.length - value.length;
    return {
      index: index + lead.length,
      property,
      valueIndex,
      value,
      written: code.slice(valueIndex, valueIndex + value.length).trim(),
    };
  });
}

/** The bracket that is open at `index`, or -1. */
function openBracket(code, index) {
  let depth = 0;
  for (let at = index - 1; at >= 0; at--) {
    const char = code[at];
    if (char === "}" || char === ")" || char === "]") depth += 1;
    else if (char === "{" || char === "(" || char === "[") {
      if (depth === 0) return at;
      depth -= 1;
    }
  }
  return -1;
}

/** Whether the innermost bracket around `index` is a brace, so that a name there is a key and not an argument. */
const insideBraces = (code, index) => code[openBracket(code, index)] === "{";

/** Where each style object of a script starts and ends. */
function styleObjects(bare) {
  const typed = [...bare.matchAll(STYLE_OBJECT)].map(({ 0: opening, index }) => {
    const inside = index + opening.length;
    // An attribute holds an expression with the object in it; after a type the brace is the object's own.
    return { from: opening.startsWith("style") ? inside : inside - 1, to: expressionEnd(bare, inside) };
  });
  const satisfying = [...bare.matchAll(STYLE_SATISFIES)].map(({ index }) => ({
    from: openBracket(bare, index - 1),
    to: index - 1,
  }));
  return [...typed, ...satisfying.filter(({ from }) => from >= 0)];
}

/** Every `key: value` of the style objects in a script, nested ones too, and every `element.style.key = value`. */
export function styleEntries({ code, bare }) {
  // By place, because one object can be inside another or say its type twice.
  const found = new Map();
  for (const { from, to } of styleObjects(bare)) {
    const block = bare.slice(from, to);
    for (const match of block.matchAll(STYLE_KEY)) {
      if (!insideBraces(block, match.index)) continue;
      const after = match.index + match[0].length;
      const start = block[after] === ":" ? after + 1 : match.index;
      const end = expressionEnd(block, start, ",");
      found.set(from + match.index, {
        index: from + match.index,
        key: match[1],
        value: block.slice(start, end).trim(),
        written: code.slice(from + start, from + end).trim(),
      });
    }
  }
  for (const { 0: target, 1: key, index } of bare.matchAll(STYLE_ASSIGNMENT)) {
    const start = index + target.length;
    const end = expressionEnd(bare, start, ",;");
    found.set(index, { index, key, value: bare.slice(start, end).trim(), written: code.slice(start, end).trim() });
  }
  return [...found.values()];
}
