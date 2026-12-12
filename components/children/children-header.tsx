import { Plus } from "lucide-react";

export function ChildrenHeader() {
  return (
    <header className="mb-[22px] flex items-end justify-between gap-4">
      <div>
        <p className="mb-1 font-display text-[12.5px] font-semibold tracking-[0.8px] text-brand-strong">
          GESTIÓN
        </p>
        <h1 className="font-display text-[26px] font-semibold text-ink sm:text-[30px]">
          Niños
        </h1>
      </div>
      <button
        type="button"
        aria-disabled="true"
        className="flex flex-none items-center gap-2 rounded-[14px] bg-linear-to-b from-brand-light to-brand px-[18px] py-[11px] text-[14.5px] font-extrabold text-white shadow-cta"
      >
        <Plus className="size-[17px]" strokeWidth={2.4} />
        Agregar niño
      </button>
    </header>
  );
}
