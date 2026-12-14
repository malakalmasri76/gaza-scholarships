import { Icon } from "@/components/ui/Icon";

export function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="relative flex min-w-0 flex-col gap-2 text-small font-semibold">
      <span>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-12 w-full min-w-0 appearance-none rounded-xl border border-line bg-white ps-4 pe-10 font-medium"
      >
        <option value="">الكل</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute inset-e-4 bottom-4">
        <Icon name="chevron" size={16} />
      </span>
    </label>
  );
}