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
        defaults: { ease: "power4.out" },
        delay: 0.15,
      });

      timeline
        .from("[data-hero-meta]", {
          y: 14,
          autoAlpha: 0,
          duration: 0.7,
        })
        .from(
          "[data-hero-word]",
          {
            autoAlpha: 0,
            duration: 1.1,
          },
          "-=0.4",
        )
        // Hold on the particle name before the headline arrives.
        .to({}, { duration: 0.5 })
        .from(
          "[data-hero-line]",
          {
            yPercent: 115,
            duration: 1.15,
            stagger: 0.16,
          },
          "-=0.1",
        )
        .to({}, { duration: 0.2 })
        .from(
          "[data-hero-aside]",
          {
            y: 24,
            autoAlpha: 0,
            duration: 0.9,
          },
          "-=0.75",
        )
        .from(
          "[data-hero-cta]",
          {
            y: 16,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.09,
          },
          "-=0.55",
        )
        .from(
          "[data-hero-foot]",
          {
            autoAlpha: 0,
            duration: 0.7,
          },
          "-=0.45",
        );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      className="hero-sky grain relative isolate overflow-hidden text-paper"
    >
      <div className="container-x relative flex min-h-svh flex-col pb-9 pt-28 md:pb-12 md:pt-32">
        <div
          data-hero-meta
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-paper/65 sm:text-[11px]">
            Web developer · Sharjah, UAE
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-paper/80 sm:text-[11px]">
            Available for projects
          </p>
        </div>

        <div data-hero-word className="relative mt-4 md:mt-5">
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

        <div className="mt-4 grid flex-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.75rem,6.6vw,6.2rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-paper">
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

          <div data-hero-aside className="lg:col-span-5 lg:pb-2 lg:pl-6 xl:pl-12">
            <p className="max-w-md text-lg leading-relaxed text-paper/75 sm:text-xl">
              I&apos;m Hannan, a self-taught web developer. I turn your idea
              into a fast, polished website that makes your business impossible
              to ignore.
            </p>

            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <a
                data-hero-cta
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-signal px-10 py-5 text-lg font-bold text-ink shadow-[0_18px_40px_-18px_rgba(255,90,54,0.8)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-paper active:translate-y-0"
              >
                Start a project
                <ArrowUpRight className="h-5 w-5" />
              </a>
              <a
                data-hero-cta
                href="#work"
                className="link-underline inline-flex items-center gap-2 text-lg font-semibold text-paper/85 transition-colors duration-300 hover:text-paper"
              >
                See my work
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
              Next.js · TypeScript · Tailwind CSS · GSAP
            </p>
          </div>
        </div>

        <div
          data-hero-foot
          className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/55 sm:mt-20"
        >
          <span>Scroll to explore</span>
          <span>English / Urdu</span>
          <span className="hidden md:inline">
            Based in Sharjah · Working worldwide
          </span>
        </div>
      </div>
    </section>
  );
}
