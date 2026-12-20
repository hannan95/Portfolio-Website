import { site } from "@/data/site";
import { ArrowUpRight, Mail, MapPin, Phone } from "@/components/icons";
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
      className="band-sunset grain section-pad relative isolate overflow-hidden pb-24 text-paper md:pb-32"
    >
      <div className="container-x relative">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div data-reveal className="lg:col-span-5">
            <h2 className="text-[clamp(2.5rem,5vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-paper">
              Tell me what you&apos;re{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-signal">
                building.
              </span>
            </h2>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-paper/70">
              Have an idea, a rough sketch or an old website that needs a new
              life? Send me the details. I&apos;ll tell you how I can help and
              what it would take.
            </p>

            <ul className="mt-12 space-y-7">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.08] text-signal">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
                        {item.label}
                      </span>
                      <span className="mt-1.5 block break-words text-base font-medium text-paper sm:text-[17px]">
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

                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="group flex items-start gap-5"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-start gap-5">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className="mt-10 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-paper/55">
              Working with clients in the UAE and beyond
            </p>
          </div>

          <div
            data-reveal
            data-reveal-delay="0.12"
            className="lg:col-span-6 lg:col-start-7"
          >
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
