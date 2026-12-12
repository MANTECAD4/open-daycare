import { Bell, House, LogOut, Plus, Sun, User, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { Avatar } from "@/components/ui/avatar";
import { Accent } from "@/lib/accent";
import type { RoomSummary, SessionUser } from "@/lib/mock-session";

type SidebarItem = "feed" | "children" | "notices" | "account";

type NavItem = {
  label: string;
  icon: LucideIcon;
  id: SidebarItem;
  href?: string;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Feed", icon: House, id: "feed", href: "/" },
  { label: "Niños", icon: Users, id: "children", href: "/ninos" },
  { label: "Avisos", icon: Bell, id: "notices" },
  { label: "Mi cuenta", icon: User, id: "account" },
];

type SidebarProps = {
  user: SessionUser;
  room: RoomSummary;
  activeItem: SidebarItem;
};

export function Sidebar({ user, room, activeItem }: SidebarProps) {
  return (
    <aside className="sticky top-0 hidden h-screen w-[248px] flex-none flex-col border-r border-line bg-surface px-4 py-6 lg:flex">
      <div className="flex items-center gap-[11px] px-2 pb-[22px] pt-1">
        <span className="flex size-[38px] flex-none items-center justify-center rounded-xl bg-linear-[155deg] from-brand-peach to-accent-coral text-white">
          <Sun className="size-[21px]" strokeWidth={2.2} />
        </span>
        <div>
          <p className="font-display text-[17px] font-semibold leading-none text-ink">
            OpenDayCare
          </p>
          <p className="mt-0.5 text-[11.5px] text-placeholder">
            {room.roomLabel}
          </p>
        </div>
      </div>

      <button
        type="button"
        className="mb-[18px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-linear-to-b from-brand-light to-brand p-3 text-[14.5px] font-extrabold text-white shadow-cta"
      >
        <Plus className="size-[17px]" strokeWidth={2.4} />
        Nueva publicación
      </button>

      <nav
        aria-label="Navegación principal"
        className="flex flex-1 flex-col gap-1"
      >
        {NAV_ITEMS.map(({ label, icon: Icon, id, href }) => {
          const isActive = id === activeItem;
          const className = `flex items-center gap-3 rounded-xl px-3 py-[11px] text-left text-[14.5px] ${
            isActive
              ? "bg-brand-soft font-extrabold text-brand-strong"
              : "font-semibold text-nav"
          }`;

          if (href) {
            return (
              <Link
                key={label}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={className}
              >
                <Icon className="size-[19px]" strokeWidth={2} />
                {label}
              </Link>
            );
          }

          return (
            <button
              key={label}
              type="button"
              aria-disabled="true"
              className={className}
            >
              <Icon className="size-[19px]" strokeWidth={2} />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="mt-2.5 border-t border-line pt-3.5">
        <div className="flex items-center gap-[11px] px-2 py-1.5">
          <Avatar initials={user.initials} accent={Accent.Coral} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-extrabold text-ink">
              {user.name}
            </p>
            <p className="text-xs text-placeholder">{user.roleLabel}</p>
          </div>
          <button
            type="button"
            aria-label="Cerrar sesión"
            className="flex size-8 flex-none items-center justify-center rounded-[10px] bg-cream text-muted"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
