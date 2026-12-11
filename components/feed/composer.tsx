import { Camera } from "lucide-react";

import { Avatar } from "@/components/ui/avatar";
import { Accent, type SessionUser } from "@/lib/mock-feed";

type ComposerProps = {
  user: SessionUser;
};

export function Composer({ user }: ComposerProps) {
  return (
    <button
      type="button"
      className="mb-6 flex w-full items-center gap-3.5 rounded-[18px] border border-line bg-surface px-[18px] py-3.5 text-left shadow-card"
    >
      <Avatar initials={user.initials} accent={Accent.Coral} size="md" />
      <span className="flex-1 text-[15px] text-placeholder">
        Compartí un momento…
      </span>
      <span className="flex size-[38px] flex-none items-center justify-center rounded-xl bg-brand-soft text-brand-strong">
        <Camera className="size-[19px]" />
      </span>
    </button>
  );
}
