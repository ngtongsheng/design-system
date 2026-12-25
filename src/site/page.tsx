import type { ReactNode } from "react";
import { Card as SharedCard } from "../components/card.tsx";
import { Stack } from "../layout/stack.tsx";

export function Page({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <Stack as="section" gap={lead ? 24 : 16}>
      {lead ? (
        <Stack gap={16}>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </Stack>
      ) : (
        <h1>{title}</h1>
      )}
      {children}
    </Stack>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Stack as="section" gap={8}>
      <h2>{title}</h2>
      {children}
    </Stack>
  );
}

export function Rules({ items }: { items: string[] }) {
  return (
    <ul className="rules">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Card({ title, lines }: { title: string; lines: string[] }) {
  return (
    <SharedCard>
      <h4>{title}</h4>
      <Stack gap={16}>
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </Stack>
    </SharedCard>
  );
}

export function Table({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <table className="table">
      <thead>
        <tr>
          {head[0] ? <th>{head[0]}</th> : <td />}
          <th>{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, second]) => (
          <tr key={first}>
            <td>{first}</td>
            <td>{second}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
