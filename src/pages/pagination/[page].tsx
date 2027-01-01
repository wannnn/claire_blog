import type { GetStaticPaths, GetStaticProps } from "next";
import HomePage from "@root/components/home/HomePage";
import { ITEMS_PER_PAGE } from "@root/lib/pagination";
import { getAllPosts } from "@root/lib/posts";

export const getStaticPaths: GetStaticPaths<{ page: string }> = () => {
  const totalPages = Math.ceil(getAllPosts().length / ITEMS_PER_PAGE);
  const paths = [];
  for (let page = 2; page <= totalPages; page++) {
    paths.push({ params: { page: String(page) } });
  }
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<object, { page: string }> = ({
  params,
}) => ({ props: { posts: getAllPosts(), page: Number(params!.page) } });

export default HomePage;
