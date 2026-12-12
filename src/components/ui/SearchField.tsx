import { Icon } from "@/components/ui/Icon";

export function SearchField(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex w-full min-w-0 flex-1 items-center gap-2 rounded-xl bg-white px-4 text-muted has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
      <Icon name="search" />
      <input
        type="search"
        aria-label="البحث عن منحة"
        placeholder="ابحث عن منحة، دولة، أو تخصص..."
        className="min-h-12 min-w-0 flex-1 text-ink outline-none! placeholder:text-muted"
        {...props}
      />
    </label>
  );
}