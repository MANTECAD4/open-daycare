import { PostCard } from "@/components/feed/post-card";
import { AppShell } from "@/components/layout/app-shell";
import { Sidebar } from "@/components/layout/sidebar";
import { feedPosts, roomSummary, sessionUser } from "@/lib/mock-feed";

export default function Home() {
  return (
    <AppShell sidebar={<Sidebar user={sessionUser} room={roomSummary} />}>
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
