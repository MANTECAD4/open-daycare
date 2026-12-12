import { Composer } from "@/components/feed/composer";
import { FeedHeader } from "@/components/feed/feed-header";
import { PostCard } from "@/components/feed/post-card";
import { AppShell } from "@/components/layout/app-shell";
import { Sidebar } from "@/components/layout/sidebar";
import { feedPosts } from "@/lib/mock-feed";
import { roomSummary, sessionUser } from "@/lib/mock-session";

export default function Home() {
  return (
    <AppShell
      sidebar={
        <Sidebar user={sessionUser} room={roomSummary} activeItem="feed" />
      }
    >
      <FeedHeader user={sessionUser} room={roomSummary} />
      <Composer user={sessionUser} />
      <div className="mb-3.5 flex items-center gap-3.5">
        <span className="font-display text-[11.5px] font-semibold tracking-[0.8px] text-muted-strong sm:text-[12.5px]">
          PUBLICADO HOY
        </span>
        <span className="h-px flex-1 bg-divider" />
      </div>
      <ul className="flex flex-col gap-4">
        {feedPosts.map((post) => (
          <li key={post.id}>
            <PostCard post={post} currentUser={sessionUser} />
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
