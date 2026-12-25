import { readdirSync, readFileSync } from "node:fs";
import { join, sep } from "node:path";
import { readCss, readScript } from "./read-source.mjs";
import { cssTokens, scriptTokens } from "./tokens.mjs";

/** Reads one file; `file` is its path from `src`. */
export function parse(file, source) {
  return file.endsWith(".css") ? { file, source, css: readCss(source) } : { file, source, script: readScript(source) };
}

/** Every stylesheet and script under `folder`, by name. Tests are left out. */
export function readTree(folder) {
  return readdirSync(folder, { recursive: true })
    .map((file) => file.split(sep).join("/"))
    .filter((file) => /\.(?:css|tsx?)$/.test(file) && !/\.test\.tsx?$/.test(file))
    .sort()
    .map((file) => parse(file, readFileSync(join(folder, file), "utf8")));
}

/** The text to look for tokens in: a script keeps its strings, a stylesheet does not. */
export const textOf = ({ css, script }) => css?.bare ?? script.code;

export const tokensIn = (entries) =>
  new Set(entries.flatMap(({ css, script }) => (css ? cssTokens(css) : scriptTokens(script))));

/** Turns what the rules found in one file into findings with lines, in reading order. */
export function locate({ file, source }, found) {
  return found
    .toSorted((a, b) => a.index - b.index)
    .map(({ index, value }) => ({ file, line: source.slice(0, index).split("\n").length, value }));
}

/** The components of a folder without a stylesheet of the same name. */
export function componentsWithoutCss(entries, folder) {
  const files = new Set(entries.map(({ file }) => file));
  return [...files]
    .filter((file) => file.startsWith(folder) && file.endsWith(".tsx") && !files.has(file.replace(/tsx$/, "css")))
    .map((file) => ({ file, value: `has no CSS file: add ${file.replace(/^.*\/|tsx$/g, "")}css` }));
}
