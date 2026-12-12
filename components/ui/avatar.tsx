import type { ReactNode } from "react";

import { Accent } from "@/lib/mock-feed";

const ACCENT_STYLES: Record<Accent, string> = {
  [Accent.Coral]: "bg-accent-coral text-white",
  [Accent.Sky]: "bg-accent-sky text-accent-sky-ink",
  [Accent.Lavender]: "bg-lavender-soft text-lavender",
  [Accent.Sand]: "bg-brand-soft text-brand-strong",
};

const SIZE_STYLES = {
  sm: "size-[38px] text-base",
  md: "size-10 text-base",
  lg: "size-11 text-[17px]",
} as const;

type AvatarSize = keyof typeof SIZE_STYLES;

type AvatarProps = {
  initials?: string;
  accent?: Accent;
  size?: AvatarSize;
  children?: ReactNode;
};

export function Avatar({
  initials,
  accent = Accent.Coral,
  size = "md",
  children,
}: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`flex flex-none items-center justify-center rounded-full font-display font-semibold ${ACCENT_STYLES[accent]} ${SIZE_STYLES[size]}`}
    >
      {children ?? initials}
    </span>
  );
}
