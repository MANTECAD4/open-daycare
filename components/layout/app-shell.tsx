import type { ReactNode } from "react";

const WIDTH_STYLES = {
  feed: "max-w-[760px]",
  wide: "max-w-[880px]",
} as const;

type AppShellProps = {
  sidebar: ReactNode;
  children: ReactNode;
  width?: keyof typeof WIDTH_STYLES;
};

export function AppShell({
  sidebar,
  children,
  width = "feed",
}: AppShellProps) {
  return (
    <div className="flex min-h-screen bg-cream">
      {sidebar}
      <main className="h-screen min-w-0 flex-1 overflow-y-auto">
        <div
          className={`mx-auto w-full ${WIDTH_STYLES[width]} px-4 pb-20 pt-6 sm:px-10 sm:pt-[34px]`}
        >
          {children}
        </div>
      </main>
    </div>
  );
}
