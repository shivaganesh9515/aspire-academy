"use client";

import { useEffect } from "react";

/**
 * Adds scroll-reveal animation classes to elements with data-animate attribute.
 * - data-animate="fade-up" → animate-on-scroll-hidden → animate-on-scroll-visible
 * - data-animate="fade-left" → fade-left → fade-visible
 * - data-animate="fade-right" → fade-right → fade-visible
 */
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const anim = el.getAttribute("data-animate");

            if (anim === "fade-up") {
              el.classList.add("animate-on-scroll-visible");
            } else if (anim === "fade-left" || anim === "fade-right") {
              el.classList.add("fade-visible");
            }

            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[data-animate]").forEach((el) => {
      const anim = el.getAttribute("data-animate");

      if (anim === "fade-up") {
        el.classList.add("animate-on-scroll-hidden");
      } else if (anim === "fade-left") {
        el.classList.add("fade-left");
      } else if (anim === "fade-right") {
        el.classList.add("fade-right");
      }

      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}
