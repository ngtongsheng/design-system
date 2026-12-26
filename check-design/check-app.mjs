// The rules for an app that uses the library. Its own parts are in src/design/ with `ui-` classes, its own tokens in
// src/design/tokens.css. There are no ignore comments: a value that is needed becomes a token.

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { cssColours, scriptColours } from "./colours.mjs";
import { componentNames, copiedNames } from "./copies.mjs";
import { cssFonts, scriptFonts } from "./fonts.mjs";
import { cssLengths, scriptLengths } from "./lengths.mjs";
import { classesWithout, rawControls, selectorsOf } from "./parts.mjs";
import { componentsWithoutCss, locate, parse, readTree, textOf, tokensIn } from "./source-tree.mjs";
import { cssSpacing, namedGaps, namedGapTokens, scriptSpacing } from "./spacing.mjs";
import { undeclaredTokens } from "./tokens.mjs";

const PARTS = "design/";
const TOKENS_FILE = "design/tokens.css";
/** The stylesheets of design/ that are not parts. */
const GLOBAL_CSS = new Set(["design/base.css", TOKENS_FILE]);
const LIBRARY_TOKENS = new URL("../src/tokens/tokens.css", import.meta.url);
const LIBRARY_INDEX = new URL("../src/index.ts", import.meta.url);
/** Set by the library in `components/hue.css`, for what lies on a hue. */
const HUE_TOKENS = ["--hue", "--hue-soft", "--hue-deep"];

/** What a screen may not write itself. The gallery lays parts out with sizes and controls of its own. */
export function screenFindings({ file, css, script }) {
  const sized = !file.startsWith("gallery/");
  if (css) return [...cssColours(css), ...cssFonts(css), ...selectorsOf("ui-", css), ...(sized ? cssLengths(css) : [])];
  return [
    ...scriptColours(script),
    ...scriptFonts(script),
    ...(sized ? [...scriptLengths(script), ...rawControls(script)] : []),
  ];
}

function partFindings({ file, css, script }, libraryNames) {
  if (script) return copiedNames(script, libraryNames);
  if (file === TOKENS_FILE) return [];
  const colours = cssColours(css).map(({ index, value }) => ({
    index,
    value: `${value} is a colour: make it a token in ${TOKENS_FILE}`,
  }));
  if (GLOBAL_CSS.has(file)) return colours;
  // A class of the library has a finding of its own.
  const classes = classesWithout(["ui-", "ds-"], css).map(({ index, value }) => ({
    index,
    value: `${value} does not start with ui-: rename it`,
  }));
  return [...colours, ...classes];
}

function findingsEverywhere(entry) {
  const { css, script } = entry;
  const named = namedGapTokens(textOf(entry));
  if (script) return [...named, ...scriptSpacing(script), ...namedGaps(script)];
  const library = selectorsOf("ds-", css).map(({ index, value }) => ({
    index,
    value: `${value} belongs to the library: use a prop of the part or a class of your own`,
  }));
  return [...named, ...cssSpacing(css), ...library];
}

/** Every finding under the `src` folder of an app, by file and line. */
export function checkApp(folder) {
  if (!existsSync(join(folder, PARTS))) {
    return [{ file: PARTS, value: "is missing: the parts and tokens of the app belong there" }];
  }
  const entries = readTree(folder);
  const library = parse("tokens.css", readFileSync(LIBRARY_TOKENS, "utf8"));
  const declared = new Set([...tokensIn([library, ...entries]), ...HUE_TOKENS]);
  const libraryNames = componentNames(parse("index.ts", readFileSync(LIBRARY_INDEX, "utf8")).script);
  const withoutCss = componentsWithoutCss(entries, PARTS).filter(({ file }) => file !== "design/icon.tsx");
  return entries.flatMap((entry) => [
    ...withoutCss.filter(({ file }) => file === entry.file),
    ...locate(entry, [
      ...(entry.file.startsWith(PARTS) ? partFindings(entry, libraryNames) : screenFindings(entry)),
      ...findingsEverywhere(entry),
      ...undeclaredTokens(textOf(entry), declared),
    ]),
  ]);
}
