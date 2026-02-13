"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function setupAosLikeAnimation() {
  const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-aos]"));
  if (!elements.length) return () => {};

  elements.forEach((element) => {
    element.classList.remove("aos-animate");
    element.classList.add("aos-init");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aos-animate");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((element) => observer.observe(element));

  return () => observer.disconnect();
}

export function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const preloader = document.querySelector("#preloader");
    if (preloader) {
      requestAnimationFrame(() => preloader.remove());
    }

    const handleScroll = () => {
      const header = document.querySelector("#header");
      if (header?.classList.contains("fixed-top")) {
        document.body.classList.toggle("scrolled", window.scrollY > 100);
      }

      const scrollTop = document.querySelector(".scroll-top");
      if (scrollTop) {
        scrollTop.classList.toggle("active", window.scrollY > 100);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const message =
        typeof event.reason === "string"
          ? event.reason
          : typeof event.reason?.message === "string"
            ? event.reason.message
            : "";

      if (
        message.includes("Could not establish connection") ||
        message.includes("Receiving end does not exist")
      ) {
        event.preventDefault();
      }
    };

    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    let disposeAos: () => void = () => {};
    const rafId = window.requestAnimationFrame(() => {
      disposeAos = setupAosLikeAnimation();
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
      window.cancelAnimationFrame(rafId);
      disposeAos();
    };
  }, [pathname]);

  return null;
}
