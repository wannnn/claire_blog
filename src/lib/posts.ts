import fs from "fs";
import path from "path";
import { getFrontmatter } from "next-mdx-remote-client/utils";
import { COUNTRY_META } from "@root/assets/country-meta";
import { POST_TYPE_LABELS, type PostType } from "@root/assets/category-tree";
import {
  metadata as legacyMetadata,
  type PostMetadata,
} from "@root/assets/post-metadata";
import { CLOUDINARY_BASE } from "@root/constants/cloudinary";

// Build-time only: import this from getStaticProps / getStaticPaths.

const CONTENT_DIR = path.join(process.cwd(), "content");

const REQUIRED_FIELDS = ["title", "description", "cover", "date", "type"] as const;

type Frontmatter = Record<(typeof REQUIRED_FIELDS)[number], string>;

function postPath(country: string, id: string): string {
  return path.join(CONTENT_DIR, country, `${id}.mdx`);
}

export function getPostSource(country: string, id: string): string {
  return fs.readFileSync(postPath(country, id), "utf8");
}

export function getPostMetadata(country: string, id: string): PostMetadata {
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
    id,
    title,
    description,
    thumbnailUrl: `${CLOUDINARY_BASE}/${cover}`,
    createdAt: date,
    postType: type as PostType,
    country,
  };
}

export function getContentPosts(): PostMetadata[] {
  return fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap(({ name: country }) =>
      fs
        .readdirSync(path.join(CONTENT_DIR, country))
        .filter((file) => file.endsWith(".mdx"))
        .map((file) => getPostMetadata(country, file.slice(0, -".mdx".length)))
    );
}

/**
 * Every listed post, in "Recent Posts" order.
 *
 * While articles are being moved to content/, post-metadata.ts still holds the
 * ones not moved yet and the order of the list. A moved article keeps its
 * place there but takes its data from its own file; a new one goes on top.
 */
export function getAllPosts(): PostMetadata[] {
  const moved = new Map(getContentPosts().map((post) => [post.id, post]));
  const listed = legacyMetadata.map((post) => {
    const own = moved.get(post.id);
    moved.delete(post.id);
    return own ?? post;
  });
  const added = [...moved.values()].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  return [...added, ...listed];
}
