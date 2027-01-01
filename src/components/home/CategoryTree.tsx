import { useMemo, useState } from "react";
import {
  buildCategoryTree,
  nodeContainsFilter,
  nodeMatchesFilter,
  nodeToFilter,
  type CategoryFilter,
  type CategoryTreeNode,
} from "@root/assets/category-tree";
import Collapse from "@root/components/home/Collapse";
import type { PostMetadata } from "@root/types/post";

interface FilterProps {
  filter: CategoryFilter | null;
  onFilterChange: (filter: CategoryFilter | null) => void;
}

const nameClass = (selected: boolean) =>
  `flex-1 py-[5px] text-left cursor-pointer hover:text-link transition-colors ${
    selected ? "text-link font-medium" : "text-muted"
  }`;

const Arrow = ({ open }: { open: boolean }) => (
  <svg
    width="6"
    height="8"
    fill="currentColor"
    aria-hidden
    className={`transition-transform duration-300 ease-out motion-reduce:transition-none ${
      open ? "rotate-90" : ""
    }`}
  >
    <path d="M0 0l6 4-6 4z" />
  </svg>
);

/** The name filters the list; the arrow opens and closes what is under it. */
const TreeNode = ({
  node,
  depth,
  filter,
  onFilterChange,
}: FilterProps & { node: CategoryTreeNode; depth: number }) => {
  // Until the reader opens or closes it: article types are open, and so is
  // anything holding the selected category.
  const [toggled, setToggled] = useState<boolean | null>(null);
  const expanded = toggled ?? (depth === 0 || nodeContainsFilter(node, filter));
  const children = node.kind === "country" ? [] : node.children;
  const selected = nodeMatchesFilter(node, filter);

  return (
    <li className={depth === 0 ? "border-t border-hairline py-2" : undefined}>
      <div className="flex items-center" style={{ paddingLeft: depth * 12 }}>
        {children.length > 0 ? (
          <button
            type="button"
            aria-expanded={expanded}
            aria-label={`${expanded ? "收合" : "展開"} ${node.label}`}
            onClick={() => setToggled(!expanded)}
            className="w-5 h-8 shrink-0 flex items-center text-muted cursor-pointer hover:text-ink"
          >
            <Arrow open={expanded} />
          </button>
        ) : (
          <span className="w-4 shrink-0" />
        )}
        <button
          type="button"
          aria-pressed={selected}
          onClick={() => onFilterChange(selected ? null : nodeToFilter(node))}
          className={nameClass(selected)}
        >
          {node.label}
        </button>
      </div>
      {children.length > 0 && (
        <Collapse open={expanded}>
          <ul>
            {children.map((child) => (
              <TreeNode
                key={child.id}
                node={child}
                depth={depth + 1}
                filter={filter}
                onFilterChange={onFilterChange}
              />
            ))}
          </ul>
        </Collapse>
      )}
    </li>
  );
};

const CategoryTree = ({
  posts,
  filter,
  onFilterChange,
}: FilterProps & { posts: PostMetadata[] }) => {
  const tree = useMemo(() => buildCategoryTree(posts), [posts]);
  // Only matters on narrow screens, where the list starts folded away.
  const [open, setOpen] = useState(false);

  const change = (next: CategoryFilter | null) => {
    setOpen(false);
    onFilterChange(next);
  };

  return (
    <nav aria-label="文章分類" className="text-sm">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="lg:hidden w-full flex items-center justify-between py-4 border-y border-hairline tracking-[0.08em] cursor-pointer"
      >
        分類
        <Arrow open={open} />
      </button>
      <h2 className="hidden lg:block mb-4 font-serif text-[17px] leading-normal tracking-[0.12em]">
        分類
      </h2>
      <Collapse
        open={open}
        className="lg:grid-rows-[1fr] lg:opacity-100 lg:visible"
      >
        <button
          type="button"
          aria-pressed={filter === null}
          onClick={() => change(null)}
          className={`${nameClass(filter === null)} w-full mb-2 mt-3 lg:mt-0`}
        >
          全部文章
        </button>
        <ul>
          {tree.map((node) => (
            <TreeNode
              key={node.id}
              node={node}
              depth={0}
              filter={filter}
              onFilterChange={change}
            />
          ))}
        </ul>
      </Collapse>
    </nav>
  );
};

export default CategoryTree;
