import Link from "next/link";
import { SITE_MARK, SITE_NAME } from "@root/constants/site";

const SiteHeader = () => (
  <header className="pt-12 pb-9">
    <Link
      href="/"
      aria-label={SITE_NAME}
      className="inline-block font-mark text-[34px] leading-none text-link hover:text-ink transition-colors"
    >
      {SITE_MARK}
    </Link>
  </header>
);

export default SiteHeader;
