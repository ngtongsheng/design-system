import { useState } from "react";
import { Button } from "../../components/button.tsx";
import { Dialog, DialogSurface } from "../../components/dialog.tsx";
import { TextField } from "../../components/text-field.tsx";
import { Grid } from "../../layout/grid.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules, Section } from "../page.tsx";
import "./dialog.css";

const confirm = { title: "Delete this item?", hint: <p>Its files are removed.</p> };

function Quality({ name, detail }: { name: string; detail: string }) {
  return (
    <button type="button" className="quality-option">
      <Stack as="span" gap={8}>
        <b>{name}</b>
        <small>{detail}</small>
      </Stack>
    </button>
  );
}

function LiveDialog() {
  const [shown, setShown] = useState(false);
  const close = () => setShown(false);
  return (
    <Stack direction="row" gap={24} className="stage">
      <Button label="Open dialog" onClick={() => setShown(true)} />
      <Dialog
        {...confirm}
        open={shown}
        onClose={close}
        answers={
          <>
            <Button label="Keep" tone="quiet" onClick={close} />
            <Button label="Delete" tone="danger" onClick={close} />
          </>
        }
      />
    </Stack>
  );
}

export function DialogPage() {
  return (
    <Page title="Dialog" lead="Only when we cannot decide for you.">
      <Stack direction="row" gap={24} className="stage scrim-stage">
        <DialogSurface
          {...confirm}
          answers={
            <>
              <Button label="Keep" tone="quiet" />
              <Button label="Delete" tone="danger" />
            </>
          }
        />
      </Stack>
      <Section title="With a field">
        <Stack direction="row" gap={24} className="stage scrim-stage">
          <DialogSurface
            title="Rename"
            answers={
              <>
                <Button label="Cancel" tone="quiet" />
                <Button label="Save" />
              </>
            }
          >
            <TextField captioned label="Name" placeholder="Quarterly report" />
          </DialogSurface>
        </Stack>
      </Section>
      <Section title="In a hue">
        <Stack direction="row" gap={24} className="stage scrim-stage">
          <DialogSurface
            title="Choose a quality"
            hue="yellow"
            hint={
              <Grid min={120} gap={8}>
                <Quality name="Fast" detail="Ready in a minute" />
                <Quality name="Best" detail="Takes longer" />
              </Grid>
            }
            answers={<Button label="Cancel" tone="white" />}
          />
        </Stack>
      </Section>
      <Section title="Width">
        <Stack direction="row" gap={24} className="stage scrim-stage">
          <DialogSurface
            {...confirm}
            size="narrow"
            answers={
              <>
                <Button label="Keep" tone="quiet" wide />
                <Button label="Delete" tone="danger" wide />
              </>
            }
          />
        </Stack>
      </Section>
      <Section title="Motion">
        <LiveDialog />
      </Section>
      <Rules
        items={[
          "The title is the question. The buttons are the answers.",
          "An answer names the act: Delete, not OK.",
          "The safe answer is quiet. Esc gives it.",
          "Say what will be lost.",
          "White by default. A hue only shows which thing it belongs to.",
          "Narrow window: answers stack at full width, the act on top.",
        ]}
      />
    </Page>
  );
}
