import { Camera } from "lucide-react";

import { Avatar } from "@/components/ui/avatar";
import { Accent } from "@/lib/accent";
import type { SessionUser } from "@/lib/mock-session";

type ComposerProps = {
  user: SessionUser;
};

export function Composer({ user }: ComposerProps) {
  return (
    <button
      type="button"
      className="mb-6 flex w-full items-center gap-3 rounded-[18px] border border-line bg-surface px-4 py-3 text-left shadow-card sm:gap-3.5 sm:px-[18px] sm:py-3.5"
    >
      <Avatar initials={user.initials} accent={Accent.Coral} size="md" />
      <span className="flex-1 text-sm text-placeholder sm:text-[15px]">
        Compartí un momento…
      </span>
      <span className="flex size-[38px] flex-none items-center justify-center rounded-xl bg-brand-soft text-brand-warm">
        <Camera className="size-[19px]" />
      </span>
    </button>
  );
}
