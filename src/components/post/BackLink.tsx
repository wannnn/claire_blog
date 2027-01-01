import type { MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { readLastList } from "@root/lib/last-list";

/** Back to the list as the reader left it, or to the homepage. */
const BackLink = () => {
  const router = useRouter();

  const goBack = async (event: MouseEvent) => {
    const opensElsewhere =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const list = readLastList();
    if (opensElsewhere || !list) return;

    event.preventDefault();
    await router.push(list.path, undefined, { scroll: false });
    window.scrollTo(0, list.scrollY);
  };

  return (
    <Link
      href="/"
      onClick={(event) => void goBack(event)}
      className="inline-block py-2 text-sm tracking-[0.08em] text-muted hover:text-link transition-colors"
    >
      ← 返回
    </Link>
  );
};

export default BackLink;
