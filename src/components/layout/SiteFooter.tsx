import { SITE_NAME } from "@root/constants/site";

const SiteFooter = () => (
  <footer className="mt-28 py-12 border-t border-hairline text-center text-xs tracking-[0.12em] text-muted">
    © {SITE_NAME}
  </footer>
);

export default SiteFooter;
