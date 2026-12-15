import { site } from "@/data/site";
import { ArrowUpRight, Github } from "@/components/icons";
import { SectionLabel } from "@/components/SectionLabel";

const facts = [
  { label: "Based in", value: "Sharjah, United Arab Emirates" },
  { label: "Education", value: "A-Levels · Computer Science, Mathematics, Physics" },
  { label: "Languages", value: "English and Urdu" },
  { label: "Focus", value: "Next.js, TypeScript, Tailwind CSS, GSAP" },
];

export function About() {
  return (
    <section id="about" className="on-light section-pad bg-paper text-ink">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div data-reveal className="lg:col-span-6">
            <SectionLabel index="03">About me</SectionLabel>
            <h2 className="mt-5 text-[clamp(2.4rem,4.8vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-ink">
              Self-taught.{" "}
              <span className="whitespace-nowrap font-serif font-normal italic tracking-[-0.02em] text-ember">
                Client-focused.
              </span>
            </h2>

            <div className="mt-7 max-w-xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                I&apos;m Hannan, a web developer based in Sharjah, UAE. I
                finished my A-Levels in Computer Science, Mathematics and
                Physics, then taught myself to design and build for the web.
              </p>
              <p>
                Today I build websites and online stores for businesses that
                want to look established from the first click. I care about the
                small things: how fast a page loads, how a button feels and how
                easy it is to find the next step.
              </p>
              <p>
                I work with clients in English and Urdu, and I keep the process
                simple: clear updates, honest timelines and no jargon.
              </p>
            </div>

            <a
              href="#contact"
              className="link-underline mt-8 inline-flex items-center gap-2 text-base font-bold text-ink transition-colors duration-300 hover:text-ember"
            >
              Have a project in mind? Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div
            data-reveal
            data-reveal-delay="0.1"
            className="lg:col-span-5 lg:col-start-8"
          >
            <aside className="on-dark relative overflow-hidden rounded-[28px] bg-ink p-7 text-paper shadow-[0_30px_80px_-40px_rgba(16,18,16,0.55)] sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,90,54,0.35),rgba(255,90,54,0)_68%)]"
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] font-serif text-3xl italic text-paper"
                  >
                    HA
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                    Open to projects
                  </span>
                </div>

                <p className="mt-10 font-serif text-3xl italic leading-[1.08] text-paper sm:text-[2.35rem]">
                  &ldquo;I care about how it feels to use, not just how it
                  looks.&rdquo;
                </p>

                <dl className="mt-9 divide-y divide-white/10 border-y border-white/10">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-[6.5rem_1fr] gap-4 py-4"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">
                        {fact.label}
                      </dt>
                      <dd className="text-sm leading-relaxed text-paper/90">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-8 inline-flex items-center gap-2 text-sm font-semibold text-paper transition-colors duration-300 hover:text-signal"
                >
                  <Github className="h-4 w-4" />
                  {site.githubLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
