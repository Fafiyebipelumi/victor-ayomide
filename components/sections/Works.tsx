import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { moreProjects, profile, projects, type Project } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { cn } from "@/lib/utils";

function ProjectCard({ project, index, featured }: { project: Project; index: number; featured?: boolean }) {
  const linkProps = project.external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <article className="group">
      <Link href={project.href} {...linkProps} className="block" aria-label={`${project.title}: ${project.tagline}`}>
        <ParallaxImage
          src={project.cover.src}
          alt={project.cover.alt}
          priority={featured}
          from={featured ? 0.88 : 0.92}
          sizes={featured ? "(min-width: 1320px) 1224px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className={cn("rounded-[18px] md:rounded-[22px]", featured ? "aspect-[16/10]" : "aspect-[1600/1255]")}
          imageClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        >
          <div className="pointer-events-none absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100 md:right-6 md:top-6 md:h-12 md:w-12">
            <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:rotate-45" />
          </div>
        </ParallaxImage>
      </Link>

      <Reveal y={16}>
        <div className="mt-5 grid grid-cols-12 items-baseline gap-x-4 gap-y-2">
          <span className="eyebrow col-span-1 tabular-nums">0{index + 1}</span>
          <div className={cn("col-span-11", featured && "md:col-span-6")}>
            <h3 className="text-[22px] tracking-tight md:text-[26px]">
              <Link href={project.href} {...linkProps}>
                {project.title}
                <span className="text-muted"> {project.tagline}</span>
              </Link>
            </h3>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink-soft text-pretty">{project.summary}</p>
          </div>
          <div
            className={cn(
              "col-span-11 col-start-2 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[14px] text-muted",
              featured && "md:col-span-5 md:col-start-8 md:justify-end",
            )}
          >
            <span>{project.category}</span>
            <span>{project.platforms}</span>
            <span className="tabular-nums">{project.year}</span>
            {project.behance ? (
              <a
                href={project.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="group/b inline-flex items-center gap-1 text-ink"
              >
                <span className="link-underline">Behance</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover/b:-translate-y-0.5 group-hover/b:translate-x-0.5"
                />
              </a>
            ) : null}
          </div>
        </div>
      </Reveal>
    </article>
  );
}

export default function Works() {
  const [featured, ...rest] = projects;

  return (
    <section id="work" className="pt-24 md:pt-36">
      <Container>
        <SectionHeader index="01" title="Selected work" aside="2024 – 2026" />

        <div className="mt-10 md:mt-14">
          <ProjectCard project={featured} index={0} featured />
        </div>

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-2 md:gap-x-6 md:gap-y-20">
          {rest.map((project, i) => (
            <div key={project.slug} className={cn(i % 2 === 1 && "md:mt-24")}>
              <ProjectCard project={project} index={i + 1} />
            </div>
          ))}
        </div>

        <div className="mt-24 md:mt-32">
          <Reveal className="flex items-baseline justify-between">
            <h3 className="eyebrow !text-ink">More projects</h3>
            <span className="eyebrow">Case studies on request</span>
          </Reveal>
          <ul className="mt-5 border-t">
            {moreProjects.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.08} y={20}>
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(`${p.title} case study`)}`}
                    className="group grid grid-cols-12 items-baseline gap-4 border-b py-6 transition-colors hover:bg-surface/60 md:py-7"
                  >
                    <span className="col-span-12 text-[24px] tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:col-span-3 md:text-[28px]">
                      {p.title}
                    </span>
                    <span className="col-span-9 text-[15px] text-ink-soft md:col-span-6">{p.description}</span>
                    <span className="col-span-3 flex items-center justify-end gap-3 text-[14px] text-muted">
                      <span className="hidden sm:inline">{p.type}</span>
                      <ArrowUpRight
                        size={16}
                        className="text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
