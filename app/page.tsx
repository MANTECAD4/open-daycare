import { PostCard } from "@/components/feed/post-card";
import { feedPosts, sessionUser } from "@/lib/mock-feed";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[760px] px-4 py-8">
      <ul className="flex flex-col gap-4">
        {feedPosts.map((post) => (
          <li key={post.id}>
            <PostCard post={post} currentUser={sessionUser} />
          </li>
        ))}
      </ul>
    </main>
  );
}
