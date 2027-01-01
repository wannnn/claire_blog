import type { ReactNode } from "react";

const Caption = ({ children }: { children: ReactNode }) => (
  <figcaption className="mt-3 text-center text-[13px] leading-[1.8] tracking-[0.04em] text-muted">
    {children}
  </figcaption>
);

export default Caption;
