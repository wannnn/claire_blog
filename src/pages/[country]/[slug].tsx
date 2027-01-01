import type { GetStaticPaths, GetStaticProps } from "next";
import { MDXClient } from "next-mdx-remote-client/csr";
import { serialize } from "next-mdx-remote-client/serialize";
import remarkBreaks from "remark-breaks";
import type { PostMetadata } from "@root/assets/post-metadata";
import { mdxComponents } from "@root/components/post/mdx-components";
import PostLayout from "@root/components/post/PostLayout";
import {
  getContentPosts,
  getPostMetadata,
  getPostSource,
} from "@root/lib/posts";
import remarkPostLayout from "@root/lib/remark-post-layout";

interface PostPageProps {
  post: PostMetadata;
  compiledSource: string;
}

type PostPageParams = { country: string; slug: string };

export const getStaticPaths: GetStaticPaths<PostPageParams> = () => ({
  paths: getContentPosts().map((post) => ({
    params: { country: post.country, slug: post.id },
  })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<
  PostPageProps,
  PostPageParams
> = async ({ params }) => {
  const { country, slug } = params!;
  const result = await serialize({
    source: getPostSource(country, slug),
    options: {
      parseFrontmatter: true,
      mdxOptions: { remarkPlugins: [remarkBreaks, remarkPostLayout] },
    },
  });
  if ("error" in result) throw result.error;

  return {
    props: {
      post: getPostMetadata(country, slug),
      compiledSource: result.compiledSource,
    },
  };
};

const PostPage = ({ post, compiledSource }: PostPageProps) => (
  <PostLayout post={post}>
    <MDXClient compiledSource={compiledSource} components={mdxComponents} />
  </PostLayout>
);

export default PostPage;
