import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const declared = (css: string) => [...css.matchAll(/^\s*(--[\w-]+):/gm)].map(([, name]) => name);

const [defaults, reducedMotion] = read("./tokens.css").split("@media (prefers-reduced-motion: reduce)");
const names = declared(defaults);

test("no token is defined twice", () => {
  expect(names).not.toHaveLength(0);
  expect(names.filter((name, index) => names.indexOf(name) !== index)).toEqual([]);
});

test("reduced motion stops every duration and adds no token", () => {
  expect(declared(reducedMotion)).toEqual(declared(defaults).filter((name) => /^\s*\d+ms/.test(defaultOf(name))));
});

test("every token in use exists", () => {
  const used = [...(read("./tokens.css") + read("./base.css")).matchAll(/var\((--[\w-]+)/g)].map(([, name]) => name);
  expect(used.filter((name) => !names.includes(name))).toEqual([]);
});

test("every row of the token map names a shared token or says it stays in the app", () => {
  const rows = read("../../docs/token-map.md")
    .split("\n")
    .filter((line) => line.startsWith("| `--"));
  expect(rows).not.toHaveLength(0);

  const wrong = rows.filter((row) => {
    const target = row.split("|")[2].trim();
    const tokens = [...target.matchAll(/`(--[\w-]+)`/g)].map(([, name]) => name);
    return target !== "stays in app" && (tokens.length === 0 || tokens.some((name) => !names.includes(name)));
  });
  expect(wrong).toEqual([]);
});

function defaultOf(name: string) {
  return defaults.split(`${name}:`)[1];
}
