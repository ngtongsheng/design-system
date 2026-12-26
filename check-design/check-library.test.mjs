import { describe, expect, it } from "vitest";
import { checkLibrary } from "./check-library.mjs";
import { temporaryTree } from "./temporary-tree.test-helper.mjs";

const found = (files) =>
  checkLibrary(
    temporaryTree({ "tokens/tokens.css": ":root { --ink: #16211e; --space-8: 8px; --space-dots: 6px; }", ...files }),
  ).map(({ file, line, value }) => `${file}${line ? `:${line}` : ""} ${value.split(":")[0]}`);

describe("the library", () => {
  it("may write sizes, raw controls and its named gaps", () => {
    expect(
      found({
        "layout/layout.css": ".ds-stack { gap: var(--space-8) }",
        "layout/stack.tsx": "",
        "components/a.css": ".ds-a { width: 8px; margin: auto; color: var(--ink) }",
        "components/a.tsx": '<Stack gap="dots"><button /></Stack>;',
        "icons/drawing.tsx": '<path stroke="currentColor" />;',
      }),
    ).toEqual([]);
  });

  it("writes a gap only in layout.css and only from a space token", () => {
    expect(
      found({
        "layout/layout.css": ".ds-stack { gap: 8px }",
        "layout/app-shell.css": ".ds-app-shell { gap: var(--space-8) }",
        "components/a.css": ".ds-a { gap: var(--space-8); margin: 8px }",
      }),
    ).toEqual([
      "components/a.css:1 gap",
      "components/a.css:1 margin",
      "layout/app-shell.css:1 gap",
      "layout/layout.css:1 gap",
    ]);
  });

  it("takes a padding back with a margin only in scroll-area.css", () => {
    const css = ".ds-a { margin: calc(-1 * var(--scroll-room)); --scroll-room: 4px }";
    expect(found({ "layout/scroll-area.css": css, "layout/app-shell.css": css })).toEqual([
      "layout/app-shell.css:1 margin",
    ]);
  });

  it("has ds- classes, and colours only in tokens.css", () => {
    expect(
      found({
        "components/a.css": ".a { color: white }",
        "components/a.tsx": '<i style={{ color: "#fff" }} />;',
        "icons/icon.tsx": '<path fill="red" />;',
      }),
    ).toEqual([
      "components/a.css:1 .a does not start with ds-",
      "components/a.css:1 white is a colour",
      "components/a.tsx:1 #fff is a colour",
      "icons/icon.tsx:1 red is a colour",
    ]);
  });

  it("has a CSS file per component, and no token that only the site declares", () => {
    expect(
      found({ "components/a.tsx": 'const width = "var(--own)";', "site/a.css": ".a { --own: 1; width: var(--own) }" }),
    ).toEqual(["components/a.tsx has no CSS file", "components/a.tsx:1 --own is declared nowhere"]);
  });
});

describe("the site", () => {
  it("may write sizes, sample colours and ds- selectors", () => {
    expect(
      found({
        "site/a.css": ".a .ds-card { width: 8px; color: #fff; margin: 0 auto }",
        "site/a.tsx": '<button style={{ background: "#ffcb52", width: 8 }} />;',
      }),
    ).toEqual([]);
  });

  it("follows the margin, gap and token rules", () => {
    expect(
      found({
        "site/a.css": ".a { gap: var(--space-8); margin: 8px; width: var(--nope) }",
        "site/a.tsx": '<Stack gap="dots" style={{ marginTop: 8 }} />;',
      }),
    ).toEqual([
      "site/a.css:1 gap",
      "site/a.css:1 margin",
      "site/a.css:1 --nope is declared nowhere",
      'site/a.tsx:1 gap "dots" belongs to one part of the library',
      "site/a.tsx:1 marginTop",
    ]);
  });
});
