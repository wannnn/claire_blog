import { useEffect } from "react";
import { useRouter } from "next/router";

const KEY = "last-list";

interface LastList {
  path: string;
  scrollY: number;
}

/** Notes which list page the reader leaves, and how far down they were. */
export function useRememberList() {
  const { asPath, events } = useRouter();

  useEffect(() => {
    const remember = () => {
      const list: LastList = { path: asPath, scrollY: window.scrollY };
      try {
        sessionStorage.setItem(KEY, JSON.stringify(list));
      } catch {
        // Storage can be blocked; 返回 then goes to the homepage.
      }
    };
    events.on("routeChangeStart", remember);
    return () => events.off("routeChangeStart", remember);
  }, [asPath, events]);
}

export function readLastList(): LastList | null {
  try {
    const saved = sessionStorage.getItem(KEY);
    return saved ? (JSON.parse(saved) as LastList) : null;
  } catch {
    return null;
  }
}
