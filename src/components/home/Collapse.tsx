import type { ReactNode } from "react";

interface CollapseProps {
  open: boolean;
  /** Extra classes, e.g. to keep it open on wide screens. */
  className?: string;
  children: ReactNode;
}

/**
 * Slides its content open and closed. Closed content can't be tabbed into, and
 * that includes an open Collapse inside a closed one, so open sets no visibility.
 */
const Collapse = ({ open, className = "", children }: CollapseProps) => (
  <div
    className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${
      open
        ? "grid-rows-[1fr] opacity-100"
        : "grid-rows-[0fr] opacity-0 invisible"
    } ${className}`}
  >
    <div className="min-h-0 overflow-hidden">{children}</div>
  </div>
);

export default Collapse;
