"use client";

import { useEffect } from "react";

function scrollToTopInstant() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/**
 * Forces the home page to always start at the very top (HeroSection)
 * on initial load, reload, back/forward navigation, and soft route visits.
 */
export function HomeScrollToTop() {
  useEffect(() => {
    const prevRestoration =
      "scrollRestoration" in window.history
        ? window.history.scrollRestoration
        : null;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }

    scrollToTopInstant();

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      scrollToTopInstant();
      raf2 = window.requestAnimationFrame(scrollToTopInstant);
    });

    const handlePageShow = () => {
      if (window.location.hash) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
      scrollToTopInstant();
    };

    window.addEventListener("pageshow", handlePageShow);

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      window.removeEventListener("pageshow", handlePageShow);
      if (prevRestoration && "scrollRestoration" in window.history) {
        window.history.scrollRestoration = prevRestoration;
      }
    };
  }, []);

  return null;
}
