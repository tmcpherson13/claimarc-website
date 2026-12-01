import { ReactNode } from "react";

interface SliderInputProps {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  display: string;
  caption?: ReactNode;
}

const SliderInput = ({ id, label, min, max, step, value, onChange, display, caption }: SliderInputProps) => (
  <div>
    <label htmlFor={id} className="flex justify-between gap-3 text-sm font-semibold">
      <span>{label}</span>
      <span className="font-extrabold tabular-nums text-[var(--dental)]">{display}</span>
    </label>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => {
        const n = Number(e.target.value);
        onChange(Number.isFinite(n) ? n : min);
      }}
      className="mt-2 w-full"
    />
    {caption && <p className="mt-1 text-xs italic text-[var(--text-lo)]">{caption}</p>}
  </div>
);

export default SliderInput;
