import type { RoomSummary, SessionUser } from "@/lib/mock-session";

type FeedHeaderProps = {
  user: SessionUser;
  room: RoomSummary;
};

export function FeedHeader({ user, room }: FeedHeaderProps) {
  const firstName = user.name.split(" ")[0];

  return (
    <header className="mb-6">
      <p className="mb-1 font-display text-[11.5px] font-semibold tracking-[0.8px] text-brand-strong sm:text-[12.5px]">
        GUARDERÍA · {room.roomLabel.toUpperCase()}
      </p>
      <h1 className="font-display text-[26px] font-semibold text-ink sm:text-3xl">
        Buenas, {firstName}
      </h1>
      <p className="mt-[5px] text-sm text-muted sm:text-[14.5px]">
        {room.childrenCount} niños · {room.dateLabel}
      </p>
    </header>
  );
}
