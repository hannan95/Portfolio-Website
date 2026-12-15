import Image from "next/image";
import { projects, type Project } from "@/data/projects";
import { site } from "@/data/site";
import { ArrowUpRight, Github } from "@/components/icons";
import { SectionLabel } from "@/components/SectionLabel";

function getHostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function ProjectCard({
  project,
  featured,
  delay = 0,
}: {
  project: Project;
  featured: boolean;
  delay?: number;
}) {
  return (
    <article
      data-reveal
      data-reveal-delay={delay || undefined}
      className="group flex h-full min-w-0 flex-col"
    >
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open the ${project.title} live site in a new tab`}
        className="block overflow-hidden rounded-[1.35rem] border border-ink/10 bg-paper-deep shadow-[0_1px_0_rgba(16,18,16,0.04)] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-30px_rgba(16,18,16,0.45)]"
      >
        <div className="flex items-center gap-2 border-b border-ink/10 bg-paper-deep px-4 py-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          </span>
          <span className="ml-2 min-w-0 flex-1 truncate font-mono text-[10px] tracking-[0.04em] text-muted">
            {getHostname(project.liveUrl)}
          </span>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden bg-paper-deep">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            quality={85}
            sizes={
              featured
                ? "(min-width: 768px) 50vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            }
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <span className="pointer-events-none absolute bottom-4 right-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-ink/90 px-4 py-2 text-xs font-bold text-paper opacity-0 backdrop-blur-sm transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View live site
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </a>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ember">
              {project.category}
            </p>
            <h3
              className={`mt-2 font-semibold tracking-[-0.03em] text-ink ${
                featured ? "text-2xl md:text-[1.8rem]" : "text-2xl"
              }`}
            >
              {project.title}
            </h3>
          </div>
          <span className="mt-1 shrink-0 rounded-full border border-ink/10 px-2.5 py-1 font-mono text-[10px] text-muted">
            {project.year}
          </span>
        </div>

        <p
          className={`mt-3 leading-relaxed text-muted ${
            featured ? "text-base" : "text-[0.95rem]"
          }`}
        >
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
          {project.tech.map((item) => (
            <li
              key={item}
              className="rounded-full border border-ink/10 bg-white/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink/75"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-6 pt-6 text-sm font-semibold">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1.5 text-ink transition-colors duration-300 hover:text-ember"
          >
            View live site
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1.5 text-muted transition-colors duration-300 hover:text-ink"
          >
            <Github className="h-4 w-4" />
            Source
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const featured = projects.filter((project) => project.featured);
  const more = projects.filter((project) => !project.featured);

  return (
    <section id="work" className="on-light section-pad bg-paper text-ink">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div data-reveal className="lg:col-span-7">
            <SectionLabel index="01">Selected work</SectionLabel>
            <h2 className="mt-5 text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-ink">
              Work that{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-ember">
                speaks for itself.
              </span>
            </h2>
          </div>

          <div
            data-reveal
            data-reveal-delay="0.1"
            className="lg:col-span-5 lg:pl-6"
          >
            <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Real products, live on the internet. Every project here was
              designed and built by me, from the first line of code to the last
              pixel.
            </p>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-5 inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors duration-300 hover:text-ember"
            >
              <Github className="h-4 w-4" />
              More experiments on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {featured.length > 0 ? (
          <div className="mt-14 grid gap-x-7 gap-y-16 md:grid-cols-2 md:items-stretch">
            {featured.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                featured
                delay={(index % 2) * 0.1}
              />
            ))}
          </div>
        ) : null}

        {more.length > 0 ? (
          <div className="mt-16 grid gap-x-7 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {more.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                featured={false}
                delay={(index % 3) * 0.08}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
