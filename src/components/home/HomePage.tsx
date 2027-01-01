import { useEffect, useMemo } from "react";
import { useRouter } from "next/router";
import {
  categoryFilterFromQuery,
  categoryFilterToQuery,
  type CategoryFilter,
} from "@root/assets/category-tree";
import CategoryTree from "@root/components/home/CategoryTree";
import Hero from "@root/components/home/Hero";
import Pagination from "@root/components/home/Pagination";
import PostCard from "@root/components/home/PostCard";
import PostSortDropdown from "@root/components/home/PostSortDropdown";
import PageHead from "@root/components/layout/PageHead";
import SiteLayout from "@root/components/layout/SiteLayout";
import { HERO, SITE_DESCRIPTION, SITE_NAME } from "@root/constants/site";
import { croppedPhoto } from "@root/lib/cloudinary";
import { useRememberList } from "@root/lib/last-list";
import { ITEMS_PER_PAGE, paginationPath } from "@root/lib/pagination";
import {
  filterPosts,
  parseSortMode,
  sortPosts,
  type SortMode,
} from "@root/lib/post-list";
import type { PostMetadata } from "@root/types/post";

const LIST_ID = "articles";

interface HomePageProps {
  posts: PostMetadata[];
  page: number;
}

/** Where a page of the list lives, with its category and order in the query. */
function listHref(page: number, sort: SortMode, filter: CategoryFilter | null) {
  return {
    pathname: paginationPath(page),
    query: {
      ...categoryFilterToQuery(filter),
      ...(sort === "oldest" ? { sort } : {}),
    },
  };
}

const HomePage = ({ posts, page }: HomePageProps) => {
  const router = useRouter();
  useRememberList();
  const sort = parseSortMode(router.query.sort);
  const filter = useMemo(
    () => categoryFilterFromQuery(router.query),
    [router.query]
  );
  const matching = useMemo(
    () => sortPosts(filterPosts(posts, filter), sort),
    [posts, filter, sort]
  );

  const totalPages = Math.max(1, Math.ceil(matching.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * ITEMS_PER_PAGE;
  const pagePosts = matching.slice(start, start + ITEMS_PER_PAGE);

  // A link to page 5 of a category that only has two pages goes to page 2.
  useEffect(() => {
    if (!router.isReady || page === safePage) return;
    void router.replace(listHref(safePage, sort, filter));
  }, [router, page, safePage, sort, filter]);

  // Back to the first page, staying at the list instead of the top photo.
  const showList = async (
    nextSort: SortMode,
    nextFilter: CategoryFilter | null
  ) => {
    await router.push(listHref(1, nextSort, nextFilter), undefined, {
      scroll: false,
    });
    document.getElementById(LIST_ID)?.scrollIntoView();
  };

  return (
    <SiteLayout width="list">
      <PageHead
        type="website"
        title={page > 1 ? `第 ${page} 頁｜${SITE_NAME}` : SITE_NAME}
        shareTitle={SITE_NAME}
        description={SITE_DESCRIPTION}
        image={croppedPhoto(HERO.photo, 1200, 630, "jpg")}
        path={paginationPath(page)}
      />

      {page === 1 ? <Hero /> : <h1 className="sr-only">{SITE_NAME}</h1>}

      <div
        id={LIST_ID}
        className="scroll-mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_168px] gap-x-18 gap-y-8 items-start"
      >
        <aside className="lg:order-last">
          <CategoryTree
            posts={posts}
            filter={filter}
            onFilterChange={(next) => void showList(sort, next)}
          />
        </aside>

        <div>
          <div className="mb-7">
            <PostSortDropdown
              value={sort}
              onChange={(next) => void showList(next, filter)}
            />
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {pagePosts.map((post) => (
              <li key={`${post.country}/${post.id}`}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
          {pagePosts.length === 0 && (
            <p className="py-12 text-center text-sm text-muted">此分類尚無文章</p>
          )}
          <Pagination
            page={safePage}
            totalPages={totalPages}
            pageHref={(target) => listHref(target, sort, filter)}
          />
        </div>
      </div>
    </SiteLayout>
  );
};

export default HomePage;
