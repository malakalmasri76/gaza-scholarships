"use client";

import { Icon } from "@/components/ui/Icon";
import { useSaved } from "@/lib/saved";

export function SaveButton({ id, title }: { id: string; title: string }) {
  const { ids, toggle } = useSaved();
  const active = ids.includes(id);

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={`${active ? "إزالة من المحفوظات" : "حفظ"}: ${title}`}
      onClick={() => toggle(id)}
      className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-line hover:bg-mist ${
        active ? "bg-mist text-pine" : "bg-white text-muted"
      }`}
    >
      <Icon name="bookmark" size={19} filled={active} />
    </button>
  );
}