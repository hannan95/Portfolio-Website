"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { ArrowUpRight, Close, Menu } from "@/components/icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onBreakpointChange);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onBreakpointChange);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header
      className={`navbar-enter fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-white/10 bg-ink/90 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6 md:h-20">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          aria-label="Hannan Abdullah — back to top"
          className="group inline-flex items-baseline text-xl font-extrabold tracking-[-0.045em] text-paper"
        >
          Hannan
          <span className="text-signal transition-transform duration-300 group-hover:translate-x-0.5">
            .
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="link-underline font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-paper/70 transition-colors duration-300 hover:text-paper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-bold text-ink transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-signal md:inline-flex"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-paper transition-colors duration-300 hover:border-white/40 md:hidden"
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100svh-72px)] overflow-y-auto overscroll-contain bg-ink md:hidden"
        >
          <nav
            aria-label="Mobile"
            className="container-x flex min-h-full flex-col pb-8 pt-3"
            style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}
          >
            {site.nav.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-white/10 py-4 text-2xl font-semibold tracking-[-0.03em] text-paper transition-colors duration-300 hover:text-signal"
              >
                {item.label}
                <span className="font-mono text-[11px] font-normal tracking-[0.16em] text-paper/55">
                  0{index + 1}
                </span>
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-signal px-6 py-4 text-base font-bold text-ink transition-colors duration-300 hover:bg-paper"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <div className="mt-6 space-y-1 font-mono text-xs text-paper/65">
              <p>{site.email}</p>
              <p>{site.phoneDisplay}</p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
