import {
  Heart,
  Image as ImageIcon,
  Megaphone,
  MessageCircle,
} from "lucide-react";

import { PostBadge } from "@/components/feed/post-badge";
import { Avatar } from "@/components/ui/avatar";
import { PostKind, type Post } from "@/lib/mock-feed";
import type { SessionUser } from "@/lib/mock-session";

type PostCardProps = {
  post: Post;
  currentUser: SessionUser;
};

export function PostCard({ post, currentUser }: PostCardProps) {
  const isAnnouncement = post.kind === PostKind.Announcement;

  return (
    <article className="rounded-[20px] border border-line bg-surface px-4 py-4 shadow-card sm:px-[22px] sm:py-5">
      <div className="mb-3.5 flex items-center gap-2.5 sm:gap-3">
        <Avatar accent={post.author.accent} size="lg">
          {isAnnouncement ? (
            <Megaphone className="size-5" />
          ) : (
            post.author.initials
          )}
        </Avatar>
        <div className="flex-1">
          <h2 className="font-display text-[16.5px] font-semibold leading-tight text-ink">
            {post.author.name}
          </h2>
          <p className="mt-0.5 text-xs text-placeholder sm:text-[12.5px]">
            <span title={post.publishedByCurrentUser ? currentUser.name : undefined}>
              {post.time}
              {post.publishedByCurrentUser ? " · publicado por vos" : null}
            </span>
          </p>
        </div>
        <PostBadge kind={post.kind} />
      </div>

      <p className="mb-2.5 text-xs text-placeholder sm:text-[12.5px]">
        Para: {post.audience}
      </p>

      <p className="text-[15px] leading-[1.55] text-ink-soft sm:text-[15.5px]">
        {post.body}
      </p>

      {post.kind === PostKind.Activity ? (
        <div className="mt-3.5 flex h-[200px] flex-col items-center justify-center gap-2 rounded-2xl border-[1.5px] border-dashed border-photo-line bg-photo text-photo-ink">
          <ImageIcon className="size-[30px]" strokeWidth={1.7} />
          {post.photoLabel ? (
            <span className="text-[13.5px]">{post.photoLabel}</span>
          ) : null}
        </div>
      ) : null}

      <div className="mt-4 flex items-center gap-3 border-t border-line-soft pt-3.5 sm:gap-[18px]">
        <span className="flex items-center gap-[7px] text-sm font-bold text-brand-warm">
          <Heart className="size-[19px] fill-current" />
          {post.reactions}
        </span>
        <span className="flex items-center gap-[7px] text-sm font-bold text-muted">
          <MessageCircle className="size-[18px]" />
          {post.comments}
        </span>
        <span className="flex-1" />
        <button
          type="button"
          aria-label={`Editar publicación de ${post.author.name}`}
          className="text-sm font-extrabold text-brand-deep"
        >
          Editar
        </button>
      </div>
    </article>
  );
}
