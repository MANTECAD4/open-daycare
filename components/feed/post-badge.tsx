import { PostKind } from "@/lib/mock-feed";

const BADGE_STYLES: Record<
  PostKind,
  { label: string; wrapper: string; dot: string }
> = {
  [PostKind.Achievement]: {
    label: "LOGRO",
    wrapper: "bg-leaf-soft text-leaf",
    dot: "bg-leaf",
  },
  [PostKind.Activity]: {
    label: "ACTIVIDAD",
    wrapper: "bg-sky-soft text-sky",
    dot: "bg-sky",
  },
  [PostKind.Announcement]: {
    label: "ANUNCIO",
    wrapper: "bg-lavender-soft text-lavender",
    dot: "bg-lavender",
  },
};

type PostBadgeProps = {
  kind: PostKind;
};

export function PostBadge({ kind }: PostBadgeProps) {
  const badge = BADGE_STYLES[kind];

  return (
    <span
      className={`flex flex-none items-center gap-1.5 rounded-full px-3 py-1.5 ${badge.wrapper}`}
    >
      <span className={`size-2 rounded-full ${badge.dot}`} />
      <span className="text-xs font-extrabold tracking-[0.5px]">
        {badge.label}
      </span>
    </span>
  );
}
