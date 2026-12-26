import { useState } from "react";
import { SettingRow } from "../../components/setting-row.tsx";
import { Switch } from "../../components/switch.tsx";
import { Icon } from "../../icons/icon.tsx";
import { Stack } from "../../layout/stack.tsx";
import { Page, Rules } from "../page.tsx";

export function SettingRowPage() {
  const [awake, setAwake] = useState(true);
  const [denoise, setDenoise] = useState(false);
  return (
    <Page title="Setting row" lead="A name and its control.">
      <Stack gap={8} className="stage">
        <SettingRow label="Keep the PC awake">
          <Switch label="Keep the PC awake" on={awake} onFlip={() => setAwake(!awake)} />
        </SettingRow>
        <SettingRow label="Denoise" info={<Icon name="info" size={16} />}>
          <Switch label="Denoise" on={denoise} onFlip={() => setDenoise(!denoise)} />
        </SettingRow>
      </Stack>
      <Rules items={["A long name wraps and the control keeps its size.", "An info mark stands beside the name."]} />
    </Page>
  );
}
