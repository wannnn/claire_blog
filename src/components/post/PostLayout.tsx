import type { ReactNode } from "react";
import Head from "next/head";
import type { PostMetadata } from "@root/assets/post-metadata";
import CreatedDate from "@root/components/typography/LastUpdate";
import Title from "@root/components/typography/Title";
import { SITE_NAME, SITE_URL } from "@root/constants/site";

interface PostLayoutProps {
  post: PostMetadata;
  children: ReactNode;
}

/** The frame every article shares: page title, sharing details and layout. */
const PostLayout = ({ post, children }: PostLayoutProps) => {
  const url = `${SITE_URL}/${post.country}/${post.id}/`;

  return (
    <>
      <Head>
        <title>{`${post.title}｜${SITE_NAME}`}</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:image" content={post.thumbnailUrl} />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <div className="min-h-screen bg-gray-50 py-10 px-2">
        <div className="max-w-5xl mx-auto bg-white rounded-lg p-6">
          <Title title={post.title} />
          <CreatedDate date={post.createdAt} />
          {children}
        </div>
      </div>
    </>
  );
};

export default PostLayout;
