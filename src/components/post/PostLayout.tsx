import type { ReactNode } from "react";
import PageHead from "@root/components/layout/PageHead";
import SiteLayout from "@root/components/layout/SiteLayout";
import BackLink from "@root/components/post/BackLink";
import PostNav from "@root/components/post/PostNav";
import PostDate from "@root/components/PostDate";
import { SITE_NAME } from "@root/constants/site";
import type { PostMetadata, PostNeighbours } from "@root/types/post";

interface PostLayoutProps {
  post: PostMetadata;
  neighbours: PostNeighbours;
  children: ReactNode;
}

/** The frame every article shares: page title, sharing details and layout. */
const PostLayout = ({ post, neighbours, children }: PostLayoutProps) => (
  <SiteLayout width="article">
    <PageHead
      type="article"
      title={`${post.title}｜${SITE_NAME}`}
      shareTitle={post.title}
      description={post.description}
      image={post.thumbnailUrl}
      path={`/${post.country}/${post.id}/`}
    />

    <BackLink />
    <article>
      <header className="mt-7 mb-10">
        <h1 className="font-serif font-semibold text-[26px] sm:text-[32px] leading-[1.5]">
          {post.title}
        </h1>
        <PostDate date={post.createdAt} className="mt-3 text-[13px]" />
      </header>
      {children}
    </article>
    <PostNav {...neighbours} />
  </SiteLayout>
);

export default PostLayout;
