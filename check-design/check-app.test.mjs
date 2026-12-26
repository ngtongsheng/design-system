import { describe, expect, it } from "vitest";
import { checkApp } from "./check-app.mjs";
import { temporaryTree } from "./temporary-tree.test-helper.mjs";

const tree = (files) => temporaryTree({ "design/tokens.css": ":root { --own-ground: #123456; }", ...files });

/** Each finding up to its advice. */
const found = (files) =>
  checkApp(tree(files)).map(({ file, line, value }) => `${file}${line ? `:${line}` : ""} ${value.split(":")[0]}`);

describe("a source tree", () => {
  it("checks every file except tests, and design/ by its own rules", () => {
    const source = tree({
      "design/part.ts": 'const a = "#123456";',
      "components/new.tsx": 'const a = "#123456";',
      "curves.test.ts": 'const a = "#123456"; const b = "var(--nope)";',
    });
    expect(checkApp(source)).toEqual([{ file: "components/new.tsx", line: 1, value: "#123456" }]);
  });
});

describe("a CSS file per part", () => {
  it("accepts a part with its CSS, an icon without and helpers", () => {
    expect(
      found({
        "design/button.tsx": "",
        "design/button.css": "",
        "design/icon.tsx": "",
        "design/tone.ts": "",
        "components/row.tsx": "",
      }),
    ).toEqual([]);
  });

  it("finds a part without one", () => {
    expect(found({ "design/button.tsx": "" })).toEqual(["design/button.tsx has no CSS file"]);
  });
});

describe("class names in design/", () => {
  it("accepts ui- classes, and dots that name no class", () => {
    const css = [
      "@layer app.parts;",
      "/* .old { } */",
      '.ui-card:hover > a[href$=".pdf"], .ui-card-head { padding: .5rem; background: url(a.png) }',
      "@media (min-resolution: 1.5dppx) { .ui-card { top: 0 } }",
      "@keyframes ui-in { 50.5% { opacity: 0 } }",
    ].join("\n");
    expect(found({ "design/card.css": css, "design/base.css": ".any { top: 0 }" })).toEqual([]);
  });

  it("finds any other class, nested ones too", () => {
    const css = ".ui-card .head { top: 0 }\n.ui-card {\n  &.open { top: 0 }\n}";
    expect(found({ "design/card.css": css })).toEqual([
      "design/card.css:1 .head does not start with ui-",
      "design/card.css:3 .open does not start with ui-",
    ]);
  });
});

describe("colours in design/", () => {
  it("accepts tokens, keywords and white-space", () => {
    const css =
      ".ui-a { white-space: nowrap; transition: white-space 1s; color: var(--ink); background: transparent; }";
    expect(found({ "design/a.css": css })).toEqual([]);
  });

  it("finds a colour in a part and in base.css", () => {
    expect(
      found({
        "design/a.css": ".ui-a {\n  color: white;\n}",
        "design/base.css": "body { background: #fff }",
      }),
    ).toEqual(["design/a.css:2 white is a colour", "design/base.css:1 #fff is a colour"]);
  });
});

describe("undeclared tokens", () => {
  it("accepts a name declared in CSS or a script, and a fallback", () => {
    expect(
      found({
        "components/a.css":
          '.a { --own: 1; width: var(--own); height: var( --fill ); top: var(--drag); left: var(--nope, 0); content: "var(--nope)" }\n@property --turn { syntax: "<angle>" }\n.b { rotate: var(--turn) }',
        "components/a.tsx": [
          '<span style={{ "--fill": share } as CSSProperties} />;',
          'node.style.setProperty("--drag", "0");',
          "const lane = `var(--$" + "{id})`; // var(--nope)",
        ].join("\n"),
      }),
    ).toEqual([]);
  });

  it("finds them in CSS and in scripts, with their lines", () => {
    expect(
      found({
        "components/a.css": ".a {\n  width: var(--gap-wdie);\n}",
        "design/b.tsx": '\nconst ink = "var(--imk)";',
        "design/b.css": ".ui-b { padding: var(--x, var(--y)) }",
      }),
    ).toEqual([
      "components/a.css:2 --gap-wdie is declared nowhere",
      "design/b.css:1 --y is declared nowhere",
      "design/b.tsx:2 --imk is declared nowhere",
    ]);
  });
});

describe("tokens of the library", () => {
  it("may be used, and given another value", () => {
    expect(
      found({
        "design/tokens.css": ":root { --page: #101010; }",
        "components/a.css": ".a { color: var(--ink-soft); padding: calc(var(--space-24) - var(--focus-room)); }",
        "components/a.tsx": '<i style={{ background: "var(--page)" }} />;',
      }),
    ).toEqual([]);
  });

  it("do not include the private ones of a part", () => {
    expect(found({ "components/a.css": ".a { background: var(--badge-hue) }" })).toEqual([
      "components/a.css:1 --badge-hue is declared nowhere",
    ]);
  });
});

describe("space between things", () => {
  it("comes only from Stack and Grid, in screens, parts and the gallery", () => {
    expect(
      found({
        "components/a.css": ".a { margin-top: var(--space-8) }",
        "design/b.css": ".ui-b { gap: var(--space-8) }",
        "design/tokens.css": ":root { margin: 1px }",
        "gallery/c.tsx": "<i style={{ marginLeft: 8 }} />;",
      }),
    ).toEqual([
      "components/a.css:1 margin-top",
      "design/b.css:1 gap",
      "design/tokens.css:1 margin",
      "gallery/c.tsx:1 marginLeft",
    ]);
  });

  it("is never one of the library's named gaps", () => {
    expect(
      found({
        "design/tokens.css": ":root { --space-dots: 8px; }",
        "design/b.css": ".ui-b { padding: var(--space-menu-rows, 4px) }",
        "design/b.tsx": '<Stack gap="segments" />;',
      }),
    ).toEqual([
      "design/b.css:1 --space-menu-rows belongs to one part of the library",
      'design/b.tsx:1 gap "segments" belongs to one part of the library',
      "design/tokens.css:1 --space-dots belongs to one part of the library",
    ]);
  });
});

describe("names of the library in design/", () => {
  it("are not given to a part of the app, with file and line", () => {
    expect(
      found({
        "design/a.tsx": "\nexport function Card() {}",
        "design/a.css": "",
        "design/b.tsx": "export const Heading = () => null;\nexport default function Icon() {}",
        "design/b.css": "",
        "design/c.tsx": "function Own() {}\nexport {\n  Own as PathField,\n};",
        "design/c.css": "",
      }),
    ).toEqual([
      "design/a.tsx:2 Card is a part of the library",
      "design/b.tsx:1 Heading is a part of the library",
      "design/b.tsx:2 Icon is a part of the library",
      "design/c.tsx:3 PathField is a part of the library",
    ]);
  });

  it("leave other names, types, hooks, re-exports of the library, and screens alone", () => {
    expect(
      found({
        "design/a.tsx": [
          "export function CardList() {}",
          "export type Hue = string;",
          "export interface Gap {}",
          "export type { Card };",
          "export { type Heading };",
          "export function useTyping() {}",
          "export const iconNames = [];",
          "function Dialog() {}",
          'export { Menu } from "@ngtongsheng/design-system";',
          "// export function Badge() {}",
          'const text = "export function Switch() {}";',
        ].join("\n"),
        "design/a.css": "",
        "components/b.tsx": "export function Card() {}",
      }),
    ).toEqual([]);
  });
});

describe("tokens of a hue", () => {
  it("may be used, but a misspelt one is found", () => {
    const css = ".ui-a { color: var(--hue-deep); background: var(--hue-soft); border-color: var(--hue) }";
    expect(found({ "design/a.css": css })).toEqual([]);
    expect(found({ "design/a.css": ".ui-a { color: var(--hue-dep) }" })).toEqual([
      "design/a.css:1 --hue-dep is declared nowhere",
    ]);
  });
});

describe("classes of the library", () => {
  it("are not styled by an app, once per place", () => {
    expect(
      found({
        "components/a.css": '.a > .ds-card { top: 0 }\n[class*="ds-"] { top: 0 }',
        "design/b.css": ".ui-b .ds-button { top: 0 }",
      }),
    ).toEqual([
      "components/a.css:1 .ds-card belongs to the library",
      'components/a.css:2 [class*="ds-"] belongs to the library',
      "design/b.css:1 .ds-button belongs to the library",
    ]);
  });

  it("are not seen in other names, comments and strings", () => {
    const css = '/* .ds-card */ .cards-row { top: 0 } .ads-x { top: 0 } .a::after { content: ".ds-card" }';
    expect(found({ "components/a.css": css })).toEqual([]);
  });
});
