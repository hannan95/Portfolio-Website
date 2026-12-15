import { ArrowUpRight } from "@/components/icons";
import { SectionLabel } from "@/components/SectionLabel";

const services = [
  {
    number: "01",
    title: "Websites that sell",
    description:
      "A clear story, a sharp design and a path that turns visitors into enquiries. Built to load fast and look right on every screen.",
    tags: ["Business websites", "Landing pages", "Portfolios"],
  },
  {
    number: "02",
    title: "Online stores",
    description:
      "From product pages to checkout, I build stores that are easy to browse and simple to buy from, so your customers keep coming back.",
    tags: ["E-commerce", "Stripe checkout", "Cart and accounts"],
  },
  {
    number: "03",
    title: "Web apps and custom ideas",
    description:
      "Have an idea that does not fit a template? I turn it into a working product with clean code you can grow.",
    tags: ["React and Next.js", "APIs", "Dashboards"],
  },
];

const process = [
  {
    number: "01",
    title: "Listen",
    description:
      "We talk about your goals, your audience and what success looks like for you.",
  },
  {
    number: "02",
    title: "Shape",
    description:
      "I map the pages, write the structure and set a clear visual direction.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "I code the site, check it on real devices and tune it for speed.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We ship, connect your domain and make sure you are ready to grow.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="section-pad relative isolate overflow-hidden bg-ink text-paper"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,90,54,0.14),rgba(255,90,54,0)_68%)]"
      />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div data-reveal className="lg:col-span-5">
            <SectionLabel index="02" tone="onDark">
              What I do
            </SectionLabel>
            <h2 className="mt-5 text-[clamp(2.4rem,4.8vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-paper">
              Built to look good.{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-signal">
                Engineered to perform.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper/65 sm:text-lg">
              Whether you need your first real website or a sharper replacement
              for an old one, you get a site that is fast, easy to use and
              built around your business goals.
            </p>
            <a
              href="#contact"
              className="link-underline mt-7 inline-flex items-center gap-2 text-base font-bold text-paper transition-colors duration-300 hover:text-signal"
            >
              Tell me about your project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-7">
            {services.map((service, index) => (
              <article
                key={service.number}
                data-reveal
                data-reveal-delay={index * 0.07}
                className="group border-t border-white/10 py-8 last:border-b lg:py-9"
              >
                <div className="flex gap-5 sm:gap-8">
                  <span className="mt-1.5 font-mono text-xs font-medium tracking-[0.16em] text-signal">
                    {service.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] text-paper transition-colors duration-300 group-hover:text-signal md:text-[1.9rem]">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-paper/65">
                      {service.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                      {service.tags.map((tag) => (
                        <li
                          key={tag}
                          className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/55"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-2 hidden h-5 w-5 shrink-0 text-paper/25 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal sm:block"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-20 border-t border-white/10 pt-9 md:mt-24">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-paper/65">
            How we get there
          </p>
          <ol className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <li
                key={step.number}
                data-reveal
                data-reveal-delay={index * 0.07}
                className="border-l border-white/10 pl-5"
              >
                <span className="font-serif text-3xl italic leading-none text-signal">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
