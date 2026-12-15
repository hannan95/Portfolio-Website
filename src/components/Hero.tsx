"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { CursorDrivenParticleTypography } from "@/components/ui/cursor-driven-particle-typography";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion) return;

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.1,
      });

      timeline
        .from("[data-hero-meta]", {
          y: 14,
          autoAlpha: 0,
          duration: 0.7,
        })
        .from(
          "[data-hero-particles]",
          {
            autoAlpha: 0,
            duration: 1.1,
          },
          "-=0.35",
        )
        .from(
          "[data-hero-line]",
          {
            yPercent: 115,
            duration: 1,
            stagger: 0.1,
          },
          "-=0.75",
        )
        .from(
          "[data-hero-aside]",
          {
            y: 24,
            autoAlpha: 0,
            duration: 0.8,
          },
          "-=0.65",
        )
        .from(
          "[data-hero-foot]",
          {
            y: 12,
            autoAlpha: 0,
            duration: 0.6,
          },
          "-=0.45",
        );

      // Gentle parallax glow as the hero scrolls away.
      gsap.to("[data-hero-glow]", {
        yPercent: 24,
        xPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate overflow-hidden bg-ink text-paper"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        data-hero-glow
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 top-4 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,90,54,0.3),rgba(255,90,54,0)_68%)]"
      />
      <div
        data-hero-glow
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -left-40 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(243,240,232,0.1),rgba(243,240,232,0)_68%)]"
      />

      <div className="container-x relative flex min-h-svh flex-col pb-7 pt-28 md:pb-9 md:pt-32">
        <div
          data-hero-meta
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/65 sm:text-[11px]">
            Web developer · Sharjah, UAE
          </p>
          <p className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/80 sm:text-[11px]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            Available for projects
          </p>
        </div>

        <div data-hero-particles className="relative mt-4 md:mt-5">
          <h1 className="sr-only">
            Hannan Abdullah — web developer in Sharjah, UAE. I build websites
            that win clients.
          </h1>
          <CursorDrivenParticleTypography
            text="HANNAN"
            fontFamily="var(--font-manrope)"
            fontSize={300}
            particleSize={1.55}
            particleDensity={8}
            dispersionStrength={16}
            returnSpeed={0.075}
            color="#F3F0E8"
            className="h-[clamp(152px,22vw,300px)]"
          />
        </div>

        <div className="mt-2 grid flex-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.6rem,6.2vw,5.6rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-paper">
              <span className="-mb-[0.06em] block overflow-hidden pb-[0.08em]">
                <span data-hero-line className="block">
                  Websites that
                </span>
              </span>
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
                <span
                  data-hero-line
                  className="block font-serif text-[1.08em] font-normal italic leading-[0.92] tracking-[-0.02em] text-signal"
                >
                  win you clients.
                </span>
              </span>
            </h2>
          </div>

          <div data-hero-aside className="lg:col-span-5 lg:pb-1 lg:pl-4 xl:pl-10">
            <p className="max-w-md text-base leading-relaxed text-paper/70 sm:text-lg">
              I&apos;m Hannan, a self-taught web developer. I turn your idea
              into a fast, polished website that makes your business impossible
              to ignore.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-signal px-7 py-4 text-base font-bold text-ink transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-paper active:translate-y-0"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/20 px-7 py-4 text-base font-semibold text-paper transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-paper/50 hover:bg-paper/5 active:translate-y-0"
              >
                See my work
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">
              Next.js · TypeScript · Tailwind CSS · GSAP
            </p>
          </div>
        </div>

        <div
          data-hero-foot
          className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55 sm:mt-14"
        >
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" />
            Scroll to explore
          </span>
          <span>English / Urdu</span>
          <span className="hidden md:inline">
            Based in Sharjah · Working worldwide
          </span>
        </div>
      </div>
    </section>
  );
}
