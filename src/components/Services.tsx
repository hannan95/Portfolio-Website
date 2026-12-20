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
      className="band-dusk grain section-pad relative isolate overflow-hidden text-paper"
    >
      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div data-reveal className="lg:col-span-5">
            <SectionLabel index="01" tone="onDark">
              What I do
            </SectionLabel>
            <h2 className="mt-6 text-[clamp(2.5rem,5vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-paper">
              Built to look good.{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-signal">
                Engineered to perform.
              </span>
            </h2>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-paper/70">
              Whether you need your first real website or a sharper replacement
              for an old one, you get a site that is fast, easy to use and
              built around your business goals.
            </p>
            <a
              href="#contact"
              className="link-underline mt-8 inline-flex items-center gap-2 text-lg font-bold text-paper transition-colors duration-300 hover:text-signal"
            >
              Tell me about your project
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>

          <div className="flex flex-col gap-10 lg:col-span-7 lg:pt-2">
            {services.map((service, index) => (
              <article
                key={service.number}
                data-reveal
                data-reveal-delay={index * 0.1}
                className="group"
              >
                <div className="flex gap-5 sm:gap-8">
                  <span className="mt-1.5 font-mono text-xs font-medium tracking-[0.16em] text-signal">
                    {service.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] text-paper transition-colors duration-300 group-hover:text-signal md:text-[2rem]">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-paper/70">
                      {service.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                      {service.tags.map((tag) => (
                        <li
                          key={tag}
                          className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/50"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-2 hidden h-5 w-5 shrink-0 text-paper/30 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal sm:block"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-28 md:mt-32">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-paper/60">
            How we get there
          </p>
          <ol className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <li key={step.number} data-reveal data-reveal-delay={index * 0.1}>
                <span className="font-serif text-4xl italic leading-none text-signal">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-paper/65">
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
