import { useEffect, useState } from "react";

// true بعد ما الصفحة تنزل شوية. بيستخدمه الهيدر عشان يبقى معتم.
export function useScrolled(at = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > at);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [at]);
  return scrolled;
}
