import { describe, expect, it } from "vitest";
import { readCss, readScript } from "./read-source.mjs";
import { cssSpacing, namedGaps, namedGapTokens, scriptSpacing } from "./spacing.mjs";

const written = (found) => found.map(({ value }) => value.replace(/: use Stack or Grid$/, ""));
const inCss = (declarations) => written(cssSpacing(readCss(`.a { ${declarations} }`)));
const inStyle = (entries) => written(scriptSpacing(readScript(`<i style={{ ${entries} }} />;`)));

describe("margin in CSS", () => {
  it.each([
    "margin: 8px",
    "margin: 0 8px",
    "margin: 0 auto 1rem",
    "margin: var(--space-8)",
    "margin: calc(0px - 1px) !important",
    "margin-top: 8px",
    "margin-left: -2px",
    "margin-block: 1em",
    "margin-inline-start: 5%",
    "margin: 0.5px",
  ])("finds %s", (declaration) => {
    expect(inCss(declaration)).toEqual([declaration]);
  });

  it.each([
    "margin: 0",
    "margin: 0 auto",
    "margin:0 auto!important",
    "margin: auto",
    "margin-left: auto",
    "margin: 0px 0.0em",
    "margin-block-end: 0",
    "scroll-margin: 8px",
    "--margin: 8px",
    "transition: margin 1s",
  ])("accepts %s", (declaration) => {
    expect(inCss(declaration)).toEqual([]);
  });

  it("looks inside nested rules and past comments", () => {
    expect(inCss("margin: 0 /* 8px */ auto; .b { margin: 8px } @media print { .c { margin: 9px } }")).toEqual([
      "margin: 8px",
      "margin: 9px",
    ]);
  });
});

describe("gap in CSS", () => {
  it.each(["gap: var(--space-8)", "row-gap: 8px", "column-gap: 1em", "grid-gap: 8px"])("finds %s", (declaration) => {
    expect(inCss(declaration)).toEqual([declaration]);
  });

  it("accepts other names", () => {
    expect(inCss("--gap: 8px; grid-template-columns: 1fr; transition: gap 1s")).toEqual([]);
  });

  it("accepts what the caller allows", () => {
    const css = readCss(".a { gap: var(--space-8); row-gap: 8px }");
    expect(written(cssSpacing(css, (gap) => gap.startsWith("var(")))).toEqual(["row-gap: 8px"]);
  });
});

describe("margin and gap in a style object", () => {
  it.each([
    "gap: 8",
    'rowGap: "var(--space-8)"',
    "columnGap: gap",
    "margin: 8",
    'marginTop: "8px"',
    'marginInline: "0 1em"',
    "marginLeft: open ? 8 : 0",
    "marginBlockEnd: size",
  ])("finds %s", (entry) => {
    expect(inStyle(entry)).toEqual([entry]);
  });

  it.each([
    "margin: 0",
    'margin: "0 auto"',
    'marginLeft: "auto"',
    'marginLeft: end ? "auto" : 0',
    "marginTop: end ? undefined : 0",
    "height: open ? gap : 0",
    "width: fit(columns, gap, 0)",
  ])("accepts %s", (entry) => {
    expect(inStyle(entry)).toEqual([]);
  });

  it("finds short and nested keys, and typed objects", () => {
    const source = [
      "const a = <i style={{ gap }} />;",
      "const b = <i style={{ ...(open ? { margin: 4 } : {}) }} />;",
      'const c: CSSProperties & Record<"--x", number> = { gap: 8, "--x": 1 };',
      "const d: Record<string, CSSProperties> = { row: { marginTop: 8 } };",
    ].join("\n");
    expect(written(scriptSpacing(readScript(source)))).toEqual(["gap: gap", "margin: 4", "gap: 8", "marginTop: 8"]);
  });

  it("finds them in an object that satisfies the type, once", () => {
    const source = [
      "const a = <i style={{ margin: 4 } satisfies CSSProperties} />;",
      "const b = { gap: 8 } satisfies CSSProperties;",
      "const c = { row: { marginTop: 8 } } as const satisfies Record<string, CSSProperties>;",
      "const d = { row: { marginLeft: 2 } satisfies CSSProperties } satisfies Record<string, CSSProperties>;",
    ].join("\n");
    expect(written(scriptSpacing(readScript(source)))).toEqual([
      "margin: 4",
      "gap: 8",
      "marginTop: 8",
      "marginLeft: 2",
    ]);
  });

  it("accepts resets there, and objects that satisfy another type", () => {
    const source = [
      'const a = { margin: "0 auto", color: ink } satisfies CSSProperties;',
      "const b = { gap: 8 } satisfies Layout;",
      "const c = { gap: 8 }; const d = { margin: 0 } satisfies CSSProperties;",
    ].join("\n");
    expect(scriptSpacing(readScript(source))).toEqual([]);
  });

  it("leaves props and other objects alone", () => {
    const source = "<Stack gap={8} />; const gap = 8; const box = { gap: 8, margin: 4 };";
    expect(scriptSpacing(readScript(source))).toEqual([]);
  });
});

describe("margin and gap set on an element", () => {
  const inScript = (source) => written(scriptSpacing(readScript(source)));

  it("finds each assignment", () => {
    const source = [
      'row.style.marginTop = "8px";',
      'ref.current!.style.gap = "var(--space-8)";',
      "const open = () => (row.style.marginLeft = wide ? size : 0);",
      'row.style.margin += "8px", next();',
    ].join("\n");
    expect(inScript(source)).toEqual([
      'marginTop: "8px"',
      'gap: "var(--space-8)"',
      "marginLeft: wide ? size : 0",
      'margin: "8px"',
    ]);
  });

  it("accepts resets, clearing, comparisons and other objects", () => {
    const source = [
      'row.style.marginTop = "0";',
      'row.style.margin = wide ? "auto" : "";',
      'row.style.gap = "";',
      'if (row.style.marginTop === "8px" || row.style.gap == gap) stop();',
      "layout.gap = 8;",
    ].join("\n");
    expect(inScript(source)).toEqual([]);
  });
});

describe("named gaps", () => {
  const named = (source) => namedGaps(readScript(source)).map(({ value }) => value.split('"')[1]);

  it("finds one handed to a gap", () => {
    expect(named('<Stack gap="dots" />')).toEqual(["dots"]);
    expect(named("<Stack gap={'segments'} />")).toEqual(["segments"]);
    expect(named('<Stack gap={tight ? "dots-tight" : "dots"} />')).toEqual(["dots-tight", "dots"]);
    expect(named('const look = { gap: "menu-rows" };')).toEqual(["menu-rows"]);
    expect(named('<ul className="ds-stack" data-gap="menu-rows" />')).toEqual(["menu-rows"]);
  });

  it("accepts steps, comparisons and the same words elsewhere", () => {
    expect(named('<Stack gap={8} className="dots" />')).toEqual([]);
    expect(named('<Stack gap={kind === "dots" ? 8 : 16} />')).toEqual([]);
    expect(named('<Row kind="segments" />')).toEqual([]);
  });

  it("finds their tokens, whole names only", () => {
    const text =
      "var(--space-dots) var(--space-dots-tight) var(--space-8) var(--space-dots-own) var(--space-segments, 0)";
    expect(namedGapTokens(text).map(({ value }) => value.split(" ")[0])).toEqual([
      "--space-dots",
      "--space-dots-tight",
      "--space-segments",
    ]);
  });
});
