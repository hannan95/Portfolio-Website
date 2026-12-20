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
    <section
      id="about"
      className="on-light band-paper grain section-pad relative isolate text-ink"
    >
      <div className="container-x relative">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div data-reveal className="lg:col-span-6">
            <SectionLabel index="02">About me</SectionLabel>
            <h2 className="mt-6 text-[clamp(2.5rem,5vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-ink">
              Self-taught.{" "}
              <span className="whitespace-nowrap font-serif font-normal italic tracking-[-0.02em] text-ember">
                Client-focused.
              </span>
            </h2>

            <div className="mt-8 max-w-xl space-y-6 text-lg leading-relaxed text-muted">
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
              className="link-underline mt-9 inline-flex items-center gap-2 text-lg font-bold text-ink transition-colors duration-300 hover:text-ember"
            >
              Have a project in mind? Let&apos;s talk
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>

          <div
            data-reveal
            data-reveal-delay="0.12"
            className="lg:col-span-5 lg:col-start-8"
          >
            <aside className="on-dark relative overflow-hidden rounded-[2rem] bg-[linear-gradient(155deg,#0d1a31_0%,#15294b_52%,#3b3a55_82%,#5c4451_100%)] p-8 text-paper shadow-[0_36px_90px_-44px_rgba(12,22,38,0.7)] sm:p-10">
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.08] font-serif text-3xl italic text-paper"
                  >
                    HA
                  </div>
                  <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/70">
                    Open to projects
                  </span>
                </div>

                <p className="mt-12 font-serif text-3xl italic leading-[1.1] text-paper sm:text-[2.4rem]">
                  &ldquo;I care about how it feels to use, not just how it
                  looks.&rdquo;
                </p>

                <dl className="mt-12 grid gap-6">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-[6.5rem_1fr] gap-4"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
                        {fact.label}
                      </dt>
                      <dd className="text-[15px] leading-relaxed text-paper/90">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-12 inline-flex items-center gap-2 text-[15px] font-semibold text-paper transition-colors duration-300 hover:text-signal"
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
