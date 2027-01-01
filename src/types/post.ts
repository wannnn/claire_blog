export type PostType = "deep-observation" | "travel-diary";

/** What the list and the article page know about an article. */
export interface PostMetadata {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  createdAt: string;
  postType: PostType;
  /** URL path segment (country folder), e.g. `thailand` → `/thailand/ciao-...` */
  country: string;
}

/** Enough of an article to link to it. */
export type PostLink = Pick<PostMetadata, "id" | "title" | "country">;

/** null where the list ends, and for articles that aren't on it. */
export interface PostNeighbours {
  older: PostLink | null;
  newer: PostLink | null;
}
