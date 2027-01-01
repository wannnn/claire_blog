import HomePage from "@root/components/home/HomePage";
import { getAllPosts } from "@root/lib/posts";

export function getStaticProps() {
  return { props: { posts: getAllPosts(), page: 1 } };
}

export default HomePage;
