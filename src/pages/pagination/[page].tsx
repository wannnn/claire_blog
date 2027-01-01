import type { InferGetStaticPropsType } from "next";
import HomePage from "@root/components/HomePage";
import { ITEMS_PER_PAGE } from "@root/lib/pagination";
import { getAllPosts } from "@root/lib/posts";

export function getStaticPaths() {
  const totalPages = Math.max(1, Math.ceil(getAllPosts().length / ITEMS_PER_PAGE));
  const paths = Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
    params: { page: String(i + 2) },
  }));

  return { paths, fallback: false };
}

export function getStaticProps() {
  return { props: { posts: getAllPosts() } };
}

const PaginationPage = ({
  posts,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  return <HomePage posts={posts} />;
};

export default PaginationPage;
