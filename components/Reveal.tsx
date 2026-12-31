"use client";

import { useEffect } from "react";

/** Adds .is-visible to .reveal elements as they enter the viewport. */
export default function Reveal() {
  useEffect(() => {
    // Signals the inline safety script in layout.tsx that reveal is running
    (window as unknown as { __reveal?: boolean }).__reveal = true;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
