import { useEffect } from "react";
import { useLang } from "./useLang.jsx";

export function usePageTitle(title) {
  const { setPageTitle } = useLang();
  useEffect(() => {
    setPageTitle(title || null);
    return () => setPageTitle(null);
  }, [title, setPageTitle]);
}
