import type { Metadata } from "next";

import { ChildrenDirectory } from "@/components/children/children-directory";
import { ChildrenHeader } from "@/components/children/children-header";
import { AppShell } from "@/components/layout/app-shell";
import { Sidebar } from "@/components/layout/sidebar";
import { children } from "@/lib/mock-children";
import { referenceDate, roomSummary, sessionUser } from "@/lib/mock-session";

export const metadata: Metadata = {
  title: "OpenDayCare · Niños",
};

export default function ChildrenPage() {
  return (
    <AppShell
      width="wide"
      sidebar={
        <Sidebar user={sessionUser} room={roomSummary} activeItem="children" />
      }
    >
      <ChildrenHeader />
      <ChildrenDirectory
        roomLabel={roomSummary.roomLabel}
        kids={children}
        referenceDate={referenceDate}
      />
    </AppShell>
  );
}
