import Link from "next/link";
import type { PostLink, PostNeighbours } from "@root/types/post";

const NavItem = ({
  post,
  label,
  className = "",
}: {
  post: PostLink;
  label: string;
  className?: string;
}) => (
  <Link
    href={`/${post.country}/${post.id}`}
    className={`group block ${className}`}
  >
    <span className="block text-[13px] tracking-[0.08em] text-muted">
      {label}
    </span>
    <span className="block mt-2 font-serif font-semibold text-base leading-[1.7] group-hover:text-link transition-colors">
      {post.title}
    </span>
  </Link>
);

/** The articles published just before and just after this one. */
const PostNav = ({ older, newer }: PostNeighbours) => {
  if (!older && !newer) return null;

  return (
    <nav
      aria-label="上一篇與下一篇"
      className="mt-20 pt-10 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-8"
    >
      {older && <NavItem post={older} label="← 上一篇" />}
      {newer && (
        <NavItem
          post={newer}
          label="下一篇 →"
          className="text-right sm:col-start-2"
        />
      )}
    </nav>
  );
};

export default PostNav;
