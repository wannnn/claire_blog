import Link from "next/link";
import type { ComponentProps } from "react";

interface PaginationProps {
  page: number;
  totalPages: number;
  pageHref: (page: number) => ComponentProps<typeof Link>["href"];
}

const linkClass = "text-muted hover:text-link transition-colors";

const Pagination = ({ page, totalPages, pageHref }: PaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="分頁"
      className="mt-20 flex justify-between text-sm tracking-[0.08em]"
    >
      {page > 1 ? (
        <Link href={pageHref(page - 1)} className={linkClass}>
          ← 上一頁
        </Link>
      ) : (
        <span />
      )}
      {page < totalPages && (
        <Link href={pageHref(page + 1)} className={linkClass}>
          下一頁 →
        </Link>
      )}
    </nav>
  );
};

export default Pagination;
