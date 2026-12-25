const strokes = [
  { path: "M280 280H512", hue: "var(--yellow)" },
  { path: "M744 280V512", hue: "var(--green)" },
  { path: "M744 744H512", hue: "var(--blue)" },
  { path: "M280 744V512", hue: "var(--coral)" },
];

export function BrandMark() {
  return (
    <svg viewBox="0 0 1024 1024" width="28" height="28" aria-hidden="true">
      <rect width="1024" height="1024" rx="224" fill="var(--ink)" />
      {strokes.map(({ path, hue }) => (
        <path key={path} d={path} stroke={hue} strokeWidth="176" strokeLinecap="round" />
      ))}
    </svg>
  );
}
