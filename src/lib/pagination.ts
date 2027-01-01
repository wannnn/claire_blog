export const ITEMS_PER_PAGE = 8;

/** Path for list page 1 is `/`, page 2+ is `/pagination/{n}/` (trailingSlash enabled). */
export function paginationPath(page: number): string {
  if (page <= 1) return "/";
  return `/pagination/${page}/`;
}
