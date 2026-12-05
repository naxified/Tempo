/** A row of pill buttons where exactly one is on, like "12 cans | 24 cans". */
export function Segmented<T extends number>({
  label,
  options,
  value,
  onChange,
  unit,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  unit: string;
}) {
  return (
    <div className="zseg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o} className={o === value ? "on" : ""} role="radio" aria-checked={o === value} onClick={() => onChange(o)}>
          {o} {unit}
        </button>
      ))}
    </div>
  );
}
