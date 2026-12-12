import { Icon } from "@/components/ui/Icon";

export function Brand() {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-pine text-lime">
        <Icon name="cap" size={24} />
      </span>
      <span className="text-[1.75rem] leading-none font-bold tracking-tight">
        مِنحة<span className="text-[#4b7737]">.</span>
      </span>
    </span>
  );
}