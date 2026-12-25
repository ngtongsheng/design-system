import { useEffect, useSyncExternalStore } from "react";
import { Stack } from "../layout/stack.tsx";
import { BrandMark } from "./brand-mark.tsx";
import { pages, sections } from "./pages.ts";

function subscribeToHash(onChange: () => void) {
  addEventListener("hashchange", onChange);
  return () => removeEventListener("hashchange", onChange);
}

const readHash = () => location.hash.slice(1);

export function App() {
  const hash = useSyncExternalStore(subscribeToHash, readHash);
  const page = pages.find((candidate) => candidate.id === hash) ?? pages[0];
  const siblings = pages.filter((candidate) => candidate.section && candidate.section === page.section);

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new page starts at its top
  useEffect(() => {
    scrollTo(0, 0);
  }, [page.id]);

  return (
    <>
      <Stack as="header" direction="row" gap={8} align="center" wrap className="bar">
        <a className="brand" href="#philosophy">
          <Stack as="span" direction="row" gap={8} align="center">
            <BrandMark />
            Design system
          </Stack>
        </a>
        <Stack as="fieldset" direction="row" gap={8} className="segments" aria-label="Section">
          {sections.map((section) => {
            const first = pages.find((candidate) => candidate.section === section);
            return (
              <label key={section} className="segment">
                <input
                  type="radio"
                  name="section"
                  checked={page.section === section}
                  disabled={!first}
                  onChange={() => {
                    if (first) location.hash = first.id;
                  }}
                />
                <span>{section}</span>
              </label>
            );
          })}
        </Stack>
      </Stack>
      <div className="shell">
        <Stack as="nav" gap={8} align="start" className="side" aria-label="Pages">
          {siblings.map((sibling) => (
            <a
              key={sibling.id}
              className="button button-small side-link"
              href={`#${sibling.id}`}
              aria-current={sibling.id === page.id ? "page" : undefined}
            >
              {sibling.title}
            </a>
          ))}
        </Stack>
        <main className="content">
          <page.Page />
        </main>
      </div>
    </>
  );
}
