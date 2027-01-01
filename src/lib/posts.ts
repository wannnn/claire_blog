import fs from "fs";
import path from "path";
import { getFrontmatter } from "next-mdx-remote-client/utils";
import { COUNTRY_META } from "@root/assets/country-meta";
import { POST_TYPE_LABELS } from "@root/assets/category-tree";
import { CLOUDINARY_BASE } from "@root/constants/cloudinary";
import type {
  PostLink,
  PostMetadata,
  PostNeighbours,
  PostType,
} from "@root/types/post";

// Build-time only: import this from getStaticProps / getStaticPaths.

const CONTENT_DIR = path.join(process.cwd(), "content");

const REQUIRED_FIELDS = ["title", "description", "cover", "date", "type"] as const;

type Frontmatter = Record<(typeof REQUIRED_FIELDS)[number], string> & {
  /** Keeps the article off the list; its page still opens by URL. */
  draft?: boolean;
};

function postPath(country: string, id: string): string {
  return path.join(CONTENT_DIR, country, `${id}.mdx`);
}

export function getPostSource(country: string, id: string): string {
  return fs.readFileSync(postPath(country, id), "utf8");
}

/** Reads and checks the details at the top of an article. */
function readPost(
  country: string,
  id: string
): { post: PostMetadata; draft: boolean } {
  const file = path.relative(process.cwd(), postPath(country, id));
  const { frontmatter } = getFrontmatter<Partial<Frontmatter>>(
    getPostSource(country, id)
  );

  for (const field of REQUIRED_FIELDS) {
    if (typeof frontmatter[field] !== "string" || !frontmatter[field]) {
      throw new Error(`${file}: 缺少 ${field}，或格式不是文字`);
    }
  }
  const { title, description, cover, date, type } = frontmatter as Frontmatter;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`${file}: date 要寫成 YYYY-MM-DD，目前是 ${date}`);
  }
  if (!Object.hasOwn(POST_TYPE_LABELS, type)) {
    throw new Error(
      `${file}: type 要是 ${Object.keys(POST_TYPE_LABELS).join(" 或 ")}，目前是 ${type}`
    );
  }
  if (!Object.hasOwn(COUNTRY_META, country)) {
    throw new Error(`${file}: 請先在 country-meta.ts 加上 ${country}`);
  }

  return {
    draft: frontmatter.draft === true,
    post: {
      id,
      title,
      description,
      thumbnailUrl: `${CLOUDINARY_BASE}/${cover}`,
      createdAt: date,
      postType: type as PostType,
      country,
    },
  };
}

export function getPostMetadata(country: string, id: string): PostMetadata {
  return readPost(country, id).post;
}

/** Every article that has a page, drafts included. */
export function getPostPaths(): { country: string; slug: string }[] {
  return fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap(({ name: country }) =>
      fs
        .readdirSync(path.join(CONTENT_DIR, country))
        .filter((file) => file.endsWith(".mdx"))
        .map((file) => ({ country, slug: file.slice(0, -".mdx".length) }))
    );
}

/** The articles on the list, newest first. */
export function getAllPosts(): PostMetadata[] {
  return getPostPaths()
    .map(({ country, slug }) => readPost(country, slug))
    .filter(({ draft }) => !draft)
    .map(({ post }) => post)
    .sort(
      (a, b) =>
        b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id)
    );
}

/** The listed articles on either side of this one. */
export function getNeighbours(country: string, id: string): PostNeighbours {
  const posts = getAllPosts();
  const index = posts.findIndex(
    (post) => post.country === country && post.id === id
  );
  const linkTo = (post: PostMetadata | undefined): PostLink | null =>
    post ? { id: post.id, title: post.title, country: post.country } : null;

  if (index === -1) return { older: null, newer: null };
  return { older: linkTo(posts[index + 1]), newer: linkTo(posts[index - 1]) };
}
