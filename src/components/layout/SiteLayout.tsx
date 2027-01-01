import type { ReactNode } from "react";
import SiteFooter from "@root/components/layout/SiteFooter";
import SiteHeader from "@root/components/layout/SiteHeader";

const WIDTHS = {
  list: "max-w-[1080px]",
  article: "max-w-[840px]",
};

interface SiteLayoutProps {
  width: keyof typeof WIDTHS;
  children: ReactNode;
}

/** The frame around a page. Header, content and footer share the same edges. */
const SiteLayout = ({ width, children }: SiteLayoutProps) => (
  <div className="px-6 sm:px-10">
    <div className={`${WIDTHS[width]} mx-auto min-h-screen flex flex-col`}>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  </div>
);

export default SiteLayout;
