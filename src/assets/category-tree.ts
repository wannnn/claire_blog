import type { PostMetadata, PostType } from "@root/types/post";
import {
  CONTINENT_LABELS,
  CONTINENT_ORDER,
  COUNTRY_META,
  ContinentId,
  formatCountryLabel,
} from "@root/assets/country-meta";

export const POST_TYPE_LABELS: Record<PostType, string> = {
  "deep-observation": "深度觀察",
  "travel-diary": "旅遊流水帳",
};

const POST_TYPE_ORDER: PostType[] = ["deep-observation", "travel-diary"];

export type CategoryTreeNode =
  | {
      kind: "post-type";
      id: string;
      postType: PostType;
      label: string;
      children: CategoryTreeNode[];
    }
  | {
      kind: "continent";
      id: string;
      postType: PostType;
      continent: ContinentId;
      label: string;
      children: CategoryTreeNode[];
    }
  | {
      kind: "country";
      id: string;
      postType: PostType;
      continent: ContinentId;
      countrySlug: string;
      label: string;
    };

export function buildCategoryTree(posts: PostMetadata[]): CategoryTreeNode[] {
  const countriesByTypeContinent = new Map<string, Set<string>>();

  for (const post of posts) {
    const continent = COUNTRY_META[post.country]?.continent;
    if (!continent) continue;
    const key = `${post.postType}:${continent}`;
    if (!countriesByTypeContinent.has(key)) {
      countriesByTypeContinent.set(key, new Set());
    }
    countriesByTypeContinent.get(key)!.add(post.country);
  }

  const tree: CategoryTreeNode[] = [];

  for (const postType of POST_TYPE_ORDER) {
    const continentNodes: CategoryTreeNode[] = [];

    for (const continent of CONTINENT_ORDER) {
      const mapKey = `${postType}:${continent}`;
      const countrySlugs = countriesByTypeContinent.get(mapKey);
      if (!countrySlugs?.size) continue;

      const countryNodes: CategoryTreeNode[] = [...countrySlugs]
        .sort((a, b) =>
          COUNTRY_META[a].label.localeCompare(COUNTRY_META[b].label, "en")
        )
        .map((slug) => ({
          kind: "country" as const,
          id: `${postType}:${continent}:${slug}`,
          postType,
          continent,
          countrySlug: slug,
          label: formatCountryLabel(slug),
        }));

      continentNodes.push({
        kind: "continent",
        id: `${postType}:${continent}`,
        postType,
        continent,
        label: CONTINENT_LABELS[continent],
        children: countryNodes,
      });
    }

    tree.push({
      kind: "post-type",
      id: postType,
      postType,
      label: POST_TYPE_LABELS[postType],
      children: continentNodes,
    });
  }

  return tree;
}

export type CategoryFilter = {
  postType: PostType;
  continent?: ContinentId;
  countrySlug?: string;
};

type QueryValue = string | string[] | undefined;

const firstValue = (value: QueryValue) =>
  Array.isArray(value) ? value[0] : value;

/** Reads the category from the URL. Anything it doesn't know is left out. */
export function categoryFilterFromQuery(query: {
  type?: QueryValue;
  continent?: QueryValue;
  country?: QueryValue;
}): CategoryFilter | null {
  const type = firstValue(query.type);
  const continent = firstValue(query.continent);
  const country = firstValue(query.country);

  if (!type || !Object.hasOwn(POST_TYPE_LABELS, type)) return null;
  const postType = type as PostType;

  // A country settles the continent, whatever the URL says.
  if (country && Object.hasOwn(COUNTRY_META, country)) {
    return {
      postType,
      continent: COUNTRY_META[country].continent,
      countrySlug: country,
    };
  }
  if (continent && Object.hasOwn(CONTINENT_LABELS, continent)) {
    return { postType, continent: continent as ContinentId };
  }
  return { postType };
}

export function categoryFilterToQuery(
  filter: CategoryFilter | null
): Record<string, string> {
  if (!filter) return {};
  const query: Record<string, string> = { type: filter.postType };
  if (filter.continent) query.continent = filter.continent;
  if (filter.countrySlug) query.country = filter.countrySlug;
  return query;
}

/** The filter a category stands for. */
export function nodeToFilter(node: CategoryTreeNode): CategoryFilter {
  return {
    postType: node.postType,
    ...(node.kind !== "post-type" && { continent: node.continent }),
    ...(node.kind === "country" && { countrySlug: node.countrySlug }),
  };
}

export function nodeMatchesFilter(
  node: CategoryTreeNode,
  filter: CategoryFilter | null
): boolean {
  if (!filter) return false;
  const own = nodeToFilter(node);
  return (
    own.postType === filter.postType &&
    own.continent === filter.continent &&
    own.countrySlug === filter.countrySlug
  );
}

/** Whether the selected category is somewhere under this one. */
export function nodeContainsFilter(
  node: CategoryTreeNode,
  filter: CategoryFilter | null
): boolean {
  if (node.kind === "country") return false;
  return node.children.some(
    (child) =>
      nodeMatchesFilter(child, filter) || nodeContainsFilter(child, filter)
  );
}
