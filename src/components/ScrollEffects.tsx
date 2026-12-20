"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Animates every element marked with data-reveal as it scrolls into view.
 * An optional data-reveal-delay (in seconds) staggers items in a row.
 * Users who prefer reduced motion see the content immediately.
 */
export function ScrollEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");

      for (const item of items) {
        const delay = Number(item.dataset.revealDelay ?? 0);

        gsap.fromTo(
          item,
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.05,
            delay: Number.isFinite(delay) ? delay : 0,
            ease: "power4.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          },
        );
      }
    });

    return () => mm.revert();
  }, []);

  return null;
}
