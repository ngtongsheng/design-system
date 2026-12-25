#!/usr/bin/env node
import { statSync } from "node:fs";
import { checkApp } from "../check-design/check-app.mjs";
import { checkLibrary } from "../check-design/check-library.mjs";

const USAGE = `Usage: check-design <src>
Finds what goes around the design system in the src folder of an app.
  --library  check the design system itself
Exit codes: 0 nothing found, 1 findings, 2 wrong call`;

const args = process.argv.slice(2);
const library = args[0] === "--library";
const folders = library ? args.slice(1) : args;
const [folder] = folders;

if (folders.length !== 1 || folder.startsWith("-") || !statSync(folder, { throwIfNoEntry: false })?.isDirectory()) {
  if (folders.length === 1 && !folder.startsWith("-")) console.error(`${folder} is not a folder.`);
  console.error(USAGE);
  process.exit(2);
}

const findings = library ? checkLibrary(folder) : checkApp(folder);
const shown = folder.replaceAll("\\", "/").replace(/\/+$/, "");
for (const { file, line, value } of findings) {
  console.log(`${shown}/${file}${line ? `:${line}` : ""}  ${value}`);
}
if (findings.length > 0) {
  console.log(`${findings.length} finding(s)`);
  process.exitCode = 1;
}
