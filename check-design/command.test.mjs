import { spawnSync } from "node:child_process";
import { symlinkSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { temporaryTree } from "./temporary-tree.test-helper.mjs";

const REPO = fileURLToPath(new URL("..", import.meta.url));

function command(cwd, args, repo = REPO) {
  const { status, stdout, stderr } = spawnSync(process.execPath, [join(repo, "bin/check-design.mjs"), ...args], {
    cwd,
    encoding: "utf8",
  });
  return { status, stdout, stderr };
}

const good = { "src/design/tokens.css": ":root { --own: 1; }" };
const bad = { ...good, "src/pages/a.css": ".a {\n  color: red;\n}" };

describe("the command", () => {
  it("passes a good tree", () => {
    expect(command(temporaryTree(good), ["src"])).toEqual({ status: 0, stdout: "", stderr: "" });
  });

  it("names files from the folder it was called in", () => {
    const { status, stdout } = command(temporaryTree(bad), ["src/"]);
    expect(status).toBe(1);
    expect(stdout).toMatch(/^src\/pages\/a\.css:2 {2}red$/m);
    expect(stdout).toMatch(/^1 finding/m);
  });

  it("gives one finding without src/design/", () => {
    const { status, stdout } = command(temporaryTree({ "src/a.css": ".a { color: red }" }), ["src"]);
    expect(status).toBe(1);
    expect(stdout).toMatch(/^src\/design\/ {2}is missing/);
    expect(stdout).toMatch(/^1 finding/m);
    expect(stdout).not.toMatch(/a\.css/);
  });

  it("looks when the package is a linked folder, as in node_modules", () => {
    const app = temporaryTree(bad);
    // A junction needs no rights on Windows; elsewhere the type is ignored.
    symlinkSync(REPO, join(app, "linked"), "junction");
    expect(command(app, ["src"], join(app, "linked")).status).toBe(1);
  });

  it.each([[[]], [["nope"]], [["src", "src"]], [["--nope", "src"]], [["--library"]], [["src/design/tokens.css"]]])(
    "exits 2 for the wrong call %j",
    (args) => {
      const { status, stdout, stderr } = command(temporaryTree(good), args);
      expect(status).toBe(2);
      expect(stdout).toBe("");
      expect(stderr).toMatch(/^Usage: check-design <src>/m);
    },
  );
});
