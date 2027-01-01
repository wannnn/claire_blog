import { useEffect, useRef, useState } from "react";
import { SORT_OPTIONS, type SortMode } from "@root/lib/post-list";

interface PostSortDropdownProps {
  value: SortMode;
  onChange: (sort: SortMode) => void;
}

const PostSortDropdown = ({ value, onChange }: PostSortDropdownProps) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative inline-block text-sm tracking-[0.08em]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 cursor-pointer hover:text-link transition-colors"
        aria-expanded={open}
      >
        {SORT_OPTIONS.find((option) => option.value === value)?.label}
        <svg
          width="10"
          height="6"
          fill="none"
          stroke="currentColor"
          aria-hidden
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M1 1l4 4 4-4" />
        </svg>
      </button>

      {/* Frosted glass: the photos behind show through, blurred. */}
      <ul
        className={`absolute -left-3 top-full z-20 mt-3 min-w-36 rounded-2xl border border-white/70 bg-white/80 p-1.5 shadow-menu backdrop-blur-xl backdrop-saturate-150 origin-top-left transition-[opacity,scale,visibility] duration-200 ease-out motion-reduce:transition-none ${
          open ? "visible opacity-100 scale-100" : "invisible opacity-0 scale-95"
        }`}
      >
        {SORT_OPTIONS.map((option) => (
          <li key={option.value}>
            <button
              type="button"
              aria-pressed={value === option.value}
              className={`w-full rounded-xl px-3 py-2 text-left cursor-pointer hover:bg-white/70 hover:text-link transition-colors ${
                value === option.value ? "text-link font-medium" : "text-ink"
              }`}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
            >
              {option.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostSortDropdown;
