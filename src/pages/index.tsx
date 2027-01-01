import type { InferGetStaticPropsType } from "next";
import HomePage from "@root/components/HomePage";
import { getAllPosts } from "@root/lib/posts";

export function getStaticProps() {
  return { props: { posts: getAllPosts() } };
}

const BlogPage = ({
  posts,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  return <HomePage posts={posts} />;
};

export default BlogPage;
