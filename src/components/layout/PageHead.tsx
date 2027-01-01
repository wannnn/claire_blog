import Head from "next/head";
import { SITE_NAME, SITE_URL } from "@root/constants/site";

interface PageHeadProps {
  /** Shown in the browser tab and search results. */
  title: string;
  /** Shown when the page is shared. */
  shareTitle: string;
  description: string;
  image: string;
  /** Path on the site, e.g. `/oman/ciao-nizwa-d1/`. */
  path: string;
  type: "website" | "article";
}

/** What search engines and shared links show for a page. */
const PageHead = ({
  title,
  shareTitle,
  description,
  image,
  path,
  type,
}: PageHeadProps) => {
  const url = `${SITE_URL}${path}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={shareTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
};

export default PageHead;
