// The rules for this repo: everything outside src/site/ is the library, with `ds-` classes.

import { cssColours, scriptColours } from "./colours.mjs";
import { cssFonts, scriptFonts } from "./fonts.mjs";
import { classesWithout } from "./parts.mjs";
import { componentsWithoutCss, locate, readTree, textOf, tokensIn } from "./source-tree.mjs";
import { cssSpacing, namedGaps, namedGapTokens, scriptSpacing } from "./spacing.mjs";
import { undeclaredTokens } from "./tokens.mjs";

const TOKENS_FILE = "tokens/tokens.css";
/** The only file that writes a gap. */
const LAYOUT_FILE = "layout/layout.css";
/** Its margin takes back its own padding, so it puts no space between two things. */
const SCROLL_FILE = "layout/scroll-area.css";
const PADDING_TAKEN_BACK = "calc(-1 * var(--scroll-room))";
const SPACE_TOKEN = /^var\(--space-[\w-]+\)$/;

const isSite = ({ file }) => file.startsWith("site/");

/** The site shows colours and sizes as samples, so it may write those, and it may place a part by its class. */
function siteFindings(entry) {
  const { css, script } = entry;
  const named = namedGapTokens(textOf(entry));
  return css ? [...named, ...cssFonts(css)] : [...named, ...namedGaps(script), ...scriptFonts(script)];
}

function libraryFindings({ file, css, script }) {
  if (file === TOKENS_FILE) return [];
  const colours = (css ? cssColours(css) : scriptColours(script)).map(({ index, value }) => ({
    index,
    value: `${value} is a colour: make it a token in ${TOKENS_FILE}`,
  }));
  if (script) return [...colours, ...scriptFonts(script)];
  const classes = classesWithout(["ds-"], css).map(({ index, value }) => ({
    index,
    value: `${value} does not start with ds-: rename it`,
  }));
  return [...colours, ...classes];
}

function spacing({ file, css, script }) {
  if (script) return scriptSpacing(script);
  return cssSpacing(
    css,
    (gap) => file === LAYOUT_FILE && SPACE_TOKEN.test(gap),
    (margin) => file === SCROLL_FILE && margin === PADDING_TAKEN_BACK,
  );
}

/** Every finding under the `src` folder of this repo, by file and line. */
export function checkLibrary(folder) {
  const entries = readTree(folder);
  // An app does not get the site, so the library may not lean on a token of it.
  const inLibrary = tokensIn(entries.filter((entry) => !isSite(entry)));
  const anywhere = tokensIn(entries);
  const withoutCss = componentsWithoutCss(entries, "components/");
  return entries.flatMap((entry) => [
    ...withoutCss.filter(({ file }) => file === entry.file),
    ...locate(entry, [
      ...(isSite(entry) ? siteFindings(entry) : libraryFindings(entry)),
      ...spacing(entry),
      ...undeclaredTokens(textOf(entry), isSite(entry) ? anywhere : inLibrary),
    ]),
  ]);
}
