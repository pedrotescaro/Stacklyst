'use client';

import { FeedRankingSwitcher, feedRankingSurfaceClassName } from '@/components/FeedRankingSwitcher';
import { PostSkeletonList } from '@/components/motion/PostSkeleton';
import { Sidebar } from '@/components/Sidebar';
import { cn } from '@/lib/cn';

/** The feed's own frame with placeholder posts, so returning never covers the screen. */
export default function FeedLoading() {
  return (
    <div data-testid="feed-loading" className="dd-platform-shell dd-platform-shell--fullscreen">
      <Sidebar user={null} />
      <div className="dd-platform-body mx-auto flex w-full min-w-0 flex-grow items-start justify-center xl:max-w-[1480px] 2xl:max-w-[1600px] xl:justify-start">
        <main
          aria-busy="true"
          className={cn(
            'dd-platform-main flex min-h-screen w-full min-w-0 max-w-[720px] flex-grow flex-col border-dd-border/60 bg-dd-bg md:border-r pb-[calc(6rem+env(safe-area-inset-bottom))] md:border-l md:pb-8 xl:max-w-[820px] 2xl:max-w-[920px]',
            feedRankingSurfaceClassName
          )}
        >
          <div className="border-b border-dd-border/60 bg-dd-bg px-3 py-3">
            <div className="mb-2 flex items-center gap-2">
              <FeedRankingSwitcher active="feed" />
            </div>
            <div aria-hidden="true" className="flex items-center gap-2 py-1">
              <div className="dd-skeleton h-11 w-24 rounded-full" />
              <div className="dd-skeleton h-11 w-24 rounded-full" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="flex min-h-14 items-center gap-3 border-b border-dd-border px-4 py-3 xl:hidden"
          >
            <div className="dd-skeleton h-10 w-10 shrink-0 rounded-full" />
            <div className="dd-skeleton h-3.5 w-40 rounded-full" />
          </div>
          <div aria-hidden="true" className="hidden border-b border-dd-border px-5 py-5 md:block">
            <div className="flex items-center gap-3">
              <div className="dd-skeleton h-9 w-9 shrink-0 rounded-full" />
              <div className="dd-skeleton h-4 w-52 rounded-full" />
            </div>
            <div className="dd-skeleton mt-3 ml-13 h-4 w-64 rounded-full" />
          </div>
          <PostSkeletonList count={4} variant="feed" />
        </main>
        {/* Holds the right column's width so the posts do not move when it arrives. */}
        <div aria-hidden="true" className="hidden w-[360px] shrink-0 xl:block xl:w-[380px]" />
      </div>
    </div>
  );
}
