import type { GetStaticPaths, GetStaticProps } from "next";
import { MDXClient } from "next-mdx-remote-client/csr";
import { serialize } from "next-mdx-remote-client/serialize";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import type { PostMetadata, PostNeighbours } from "@root/types/post";
import { mdxComponents } from "@root/components/post/mdx-components";
import PostLayout from "@root/components/post/PostLayout";
import {
  getNeighbours,
  getPostMetadata,
  getPostPaths,
  getPostSource,
} from "@root/lib/posts";
import remarkPostLayout from "@root/lib/remark-post-layout";

interface PostPageProps {
  post: PostMetadata;
  neighbours: PostNeighbours;
  compiledSource: string;
}

type PostPageParams = { country: string; slug: string };

export const getStaticPaths: GetStaticPaths<PostPageParams> = () => ({
  paths: getPostPaths().map((params) => ({ params })),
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
      mdxOptions: {
        remarkPlugins: [
          // A single ~ is common in the text (「3~4 天」), so only ~~ strikes out.
          [remarkGfm, { singleTilde: false }],
          remarkBreaks,
          remarkPostLayout,
        ],
      },
    },
  });
  if ("error" in result) throw result.error;

  return {
    props: {
      post: getPostMetadata(country, slug),
      neighbours: getNeighbours(country, slug),
      compiledSource: result.compiledSource,
    },
  };
};

const PostPage = ({ post, neighbours, compiledSource }: PostPageProps) => (
  <PostLayout post={post} neighbours={neighbours}>
    <MDXClient compiledSource={compiledSource} components={mdxComponents} />
  </PostLayout>
);

export default PostPage;
