import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { App } from "./app.tsx";

test("the shell renders with the app in it", () => {
  const html = renderToString(<App />);
  expect(html).toContain("ds-app-shell");
  expect(html).toContain("Seed shelf");
  expect(html).toContain("ui-packet-label");
});
