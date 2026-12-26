import { type KeyboardEvent, useState } from "react";
import { PictureCard } from "../../components/picture-card.tsx";
import { Grid } from "../../layout/grid.tsx";
import { Page, Rules } from "../page.tsx";

/** Wider or taller than square, to show the cut. */
function drawing(width: number, height: number, colour: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${colour}"/><circle cx="50%" cy="50%" r="30" fill="white"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const songs = [
  { title: "Paper Lanterns", artist: "The Driftwoods", picture: drawing(160, 90, "teal") },
  { title: "Golden Hour Drive", artist: "Marco Silva", picture: drawing(90, 160, "goldenrod") },
  { title: "Midnight Harbour", artist: "Lena Park", picture: drawing(120, 120, "steelblue") },
  { title: "夜空のメロディ", artist: "Aoi Mori", picture: drawing(200, 100, "indianred") },
];

const steps: Partial<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1 };

export function PictureCardPage() {
  const [picked, setPicked] = useState(0);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = steps[event.key];
    const next = step === undefined ? undefined : event.currentTarget.parentElement?.children[picked + step];
    if (step === undefined || !(next instanceof HTMLElement)) return;
    event.preventDefault();
    setPicked(picked + step);
    next.focus();
  };

  return (
    <Page title="Picture card" lead="One choice among pictures.">
      <Grid min={160} gap={8} role="listbox" aria-label="Songs">
        {songs.map((song, index) => (
          <PictureCard
            key={song.title}
            picture={<img src={song.picture} alt="" />}
            selected={picked === index}
            tabIndex={picked === index ? 0 : -1}
            onClick={() => setPicked(index)}
            onKeyDown={onKeyDown}
          >
            <b>{song.title}</b>
            <br />
            {song.artist}
          </PictureCard>
        ))}
      </Grid>
      <Rules
        items={[
          "The picture is square and runs to the edge. The card rounds it.",
          "Chosen: a neutral ground behind the caption, never a border.",
          "It is an option of the list around it, which moves the keyboard.",
        ]}
      />
    </Page>
  );
}
