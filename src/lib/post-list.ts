import { PostMetadata } from "@root/types/post";
import { CategoryFilter } from "@root/assets/category-tree";
import { getContinentForCountry } from "@root/assets/country-meta";

export type SortMode = "newest" | "oldest";

export const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: "newest", label: "由新到舊" },
  { value: "oldest", label: "由舊到新" },
];

export function filterPosts(
  posts: PostMetadata[],
  filter: CategoryFilter | null
): PostMetadata[] {
  if (!filter) return posts;

  return posts.filter(
    (post) =>
      post.postType === filter.postType &&
      (!filter.continent ||
        getContinentForCountry(post.country) === filter.continent) &&
      (!filter.countrySlug || post.country === filter.countrySlug)
  );
}

/** Expects posts newest first, as getAllPosts() returns them. */
export function sortPosts(
  posts: PostMetadata[],
  sort: SortMode
): PostMetadata[] {
  return sort === "oldest" ? [...posts].reverse() : posts;
}

export function parseSortMode(value: string | string[] | undefined): SortMode {
  return value === "oldest" ? "oldest" : "newest";
}
