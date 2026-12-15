import { site } from "@/data/site";
import { Github, Mail, Phone } from "@/components/icons";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-x">
        <div className="flex flex-col gap-9 border-t border-white/10 py-10 md:flex-row md:items-start md:justify-between md:gap-12">
          <div className="max-w-sm">
            <a
              href="#top"
              aria-label="Hannan Abdullah — back to top"
              className="inline-flex items-baseline text-2xl font-extrabold tracking-[-0.045em] text-paper"
            >
              Hannan
              <span className="text-signal">.</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-paper/60">
              Web developer in Sharjah, UAE. Building fast, polished websites
              for businesses that want to stand out.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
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

          <div className="flex items-center gap-3">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hannan Abdullah on GitHub (opens in a new tab)"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-paper transition-[border-color,color,background-color] duration-300 hover:border-signal hover:bg-signal hover:text-ink"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="Email Hannan Abdullah"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-paper transition-[border-color,color,background-color] duration-300 hover:border-signal hover:bg-signal hover:text-ink"
            >
              <Mail className="h-[18px] w-[18px]" />
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Hannan Abdullah on WhatsApp (opens in a new tab)"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-paper transition-[border-color,color,background-color] duration-300 hover:border-signal hover:bg-signal hover:text-ink"
            >
              <Phone className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Hannan Abdullah. Built with care in Sharjah.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em]">
            Next.js · Tailwind CSS · GSAP · Resend
          </p>
        </div>
      </div>
    </footer>
  );
}
