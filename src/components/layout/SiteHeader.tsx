import Link from "next/link";
import { SITE_NAME } from "@root/constants/site";

const SiteHeader = () => (
  <header className="pt-12 pb-9">
    <Link
      href="/"
      className="font-serif font-semibold text-[21px] leading-normal tracking-[0.025em] hover:text-link transition-colors"
    >
      {SITE_NAME}
    </Link>
  </header>
);

export default SiteHeader;
