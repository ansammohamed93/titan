import { useEffect } from "react";
import { useLang } from "./useLang.jsx";

// عنوان التاب لصفحة داخلية، وبيرجع لعنوان الموقع لما تخرج منها.
export function usePageTitle(title) {
  const { setPageTitle } = useLang();
  useEffect(() => {
    setPageTitle(title || null);
    return () => setPageTitle(null);
  }, [title, setPageTitle]);
}
