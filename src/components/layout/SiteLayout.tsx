import type { ReactNode } from "react";
import SiteFooter from "@root/components/layout/SiteFooter";
import SiteHeader from "@root/components/layout/SiteHeader";

/** The frame around a page. Header, content and footer share the same edges. */
const SiteLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-page text-ink font-sans px-6 sm:px-10">
    <div className="max-w-[1080px] mx-auto min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  </div>
);

export default SiteLayout;
