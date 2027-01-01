import type { ReactNode } from "react";

/** One part of an article, from one `---` to the next. */
const Section = ({ children }: { children: ReactNode }) => (
  <section className="mb-16 sm:mb-18 last:mb-0 space-y-6 text-base sm:text-[17px] leading-[2] tracking-[0.02em]">
    {children}
  </section>
);

export default Section;
