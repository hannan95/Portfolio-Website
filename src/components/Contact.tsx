import { site } from "@/data/site";
import { ArrowUpRight, Mail, MapPin, Phone } from "@/components/icons";
import { SectionLabel } from "@/components/SectionLabel";
import { ContactForm } from "@/components/ContactForm";

const contactItems = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Phone / WhatsApp",
    value: site.phoneDisplay,
    href: site.whatsappHref,
    icon: Phone,
    external: true,
  },
  {
    label: "Based in",
    value: "Sharjah, United Arab Emirates",
    href: null,
    icon: MapPin,
    external: false,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="section-pad relative isolate overflow-hidden bg-ink pb-20 text-paper md:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,90,54,0.18),rgba(255,90,54,0)_68%)]"
      />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div data-reveal className="lg:col-span-5">
            <SectionLabel index="04" tone="onDark">
              Start a project
            </SectionLabel>
            <h2 className="mt-5 text-[clamp(2.4rem,4.8vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-paper">
              Tell me what you&apos;re{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-signal">
                building.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper/65 sm:text-lg">
              Have an idea, a rough sketch or an old website that needs a new
              life? Send me the details. I&apos;ll tell you how I can help and
              what it would take.
            </p>

            <ul className="mt-10 space-y-3">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-signal">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">
                        {item.label}
                      </span>
                      <span className="mt-1 block break-words text-[15px] font-medium text-paper sm:text-base">
                        {item.value}
                      </span>
                    </span>
                    {item.href ? (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="ml-auto mt-3 hidden h-4 w-4 shrink-0 text-paper/35 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal sm:block"
                      />
                    ) : null}
                  </>
                );

                const rowClass =
                  "flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4";

                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className={`group ${rowClass} transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-signal/50 hover:bg-white/[0.06]`}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className={rowClass}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-paper/55">
              Working with clients in the UAE and beyond
            </p>
          </div>

          <div
            data-reveal
            data-reveal-delay="0.1"
            className="lg:col-span-6 lg:col-start-7"
          >
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
