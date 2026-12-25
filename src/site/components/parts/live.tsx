// The parts hold no value, so a live sample keeps it here.
import { type ComponentProps, useState } from "react";
import { Segments } from "../../../components/segments.tsx";
import { Slider } from "../../../components/slider.tsx";
import { Switch } from "../../../components/switch.tsx";

type LiveSwitchProps = Omit<ComponentProps<typeof Switch>, "on" | "onFlip"> & { start?: boolean };

export function LiveSwitch({ start = false, ...rest }: LiveSwitchProps) {
  const [on, setOn] = useState(start);
  return <Switch {...rest} on={on} onFlip={() => setOn(!on)} />;
}

type LiveSegmentsProps = Omit<ComponentProps<typeof Segments<string>>, "value" | "onPick"> & { start: string };

export function LiveSegments({ start, ...rest }: LiveSegmentsProps) {
  const [value, setValue] = useState(start);
  return <Segments {...rest} value={value} onPick={setValue} />;
}

type LiveSliderProps = Omit<ComponentProps<typeof Slider>, "value" | "onChange"> & { start: number };

export function LiveSlider({ start, ...rest }: LiveSliderProps) {
  const [value, setValue] = useState(start);
  return <Slider {...rest} value={value} onChange={setValue} />;
}
