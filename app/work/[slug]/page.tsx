import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ParallaxImage, ScrollScale } from "@/components/motion/ParallaxImage";
import { WordsReveal } from "@/components/motion/WordsReveal";

type Params = { slug: string };

const caseStudies = projects.filter((p) => p.caseStudy);

export function generateStaticParams(): Params[] {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title}: ${project.tagline}`,
    description: project.summary,
    openGraph: { images: [project.cover.src] },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project?.caseStudy) notFound();

  const { caseStudy } = project;
  const next = projects[(index + 1) % projects.length];
  const nextIsExternal = Boolean(next.external);

  return (
    <article className="pt-28 md:pt-36">
      <Container>
        <Link href="/#work" className="group inline-flex items-center gap-2 text-[14px] text-muted hover:text-ink">
          <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
          <span className="link-underline">All work</span>
        </Link>

        <header className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-8">
            <p className="eyebrow">
              Case study · {project.category} · {project.year}
            </p>
            <h1 className="mt-6 text-[clamp(3.5rem,11vw,10rem)] font-normal leading-[0.88] tracking-[-0.05em]">
              {project.title}
            </h1>
            <p className="mt-5 text-[clamp(1.5rem,3vw,2.5rem)] leading-tight tracking-[-0.025em] text-muted">
              {project.tagline}
            </p>
          </div>
          <div className="flex flex-col justify-end gap-6 md:col-span-4">
            <p className="text-[16px] leading-relaxed text-ink-soft text-pretty">{caseStudy.intro}</p>
            {project.behance ? (
              <a
                href={project.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] text-paper transition-transform hover:scale-[1.02]"
              >
                View full project on Behance
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
              </a>
            ) : null}
          </div>
        </header>

        <div className="mt-14 md:mt-20">
          <ParallaxImage
            src={project.cover.src}
            alt={project.cover.alt}
            priority
            from={0.94}
            sizes="(min-width: 1320px) 1224px, 100vw"
            className="aspect-[16/10] rounded-[18px] md:rounded-[24px]"
          />
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-x-6 gap-y-8 border-t pt-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {caseStudy.meta.map((m) => (
            <div key={m.label}>
              <dt className="eyebrow">{m.label}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-pretty">{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-24 grid gap-12 md:mt-36 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-4">
            <WordsReveal
              text="Three apps, one calm timeline."
              muted={["one", "calm", "timeline."]}
              className="text-[clamp(2rem,4vw,3.5rem)] leading-[1] tracking-[-0.035em]"
            />
          </div>
          <Reveal delay={0.08} className="md:col-span-4 md:col-start-6">
            <h3 className="eyebrow !text-ink">The challenge</h3>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-soft text-pretty">{caseStudy.challenge}</p>
          </Reveal>
          <Reveal delay={0.14} className="md:col-span-3 md:col-start-10">
            <h3 className="eyebrow !text-ink">The solution</h3>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-soft text-pretty">{caseStudy.solution}</p>
          </Reveal>
        </div>

        <div className="mt-20 space-y-4 md:mt-28 md:space-y-6">
          {caseStudy.gallery.map((img) => (
            <ScrollScale key={img.src}>
              <figure className="overflow-hidden rounded-[14px] bg-surface md:rounded-[22px]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1320px) 1224px, 100vw"
                  className="h-auto w-full"
                />
              </figure>
            </ScrollScale>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t pt-8 md:mt-28 md:flex-row md:items-center">
          {project.behance ? (
            <a
              href={project.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[15px]"
            >
              <span className="link-underline">See the prototype, films and every screen on Behance</span>
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span />
          )}
        </div>
      </Container>

      <Link
        href={next.href}
        {...(nextIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group mt-24 block border-t md:mt-32"
      >
        <Container className="flex items-end justify-between gap-6 py-16 md:py-24">
          <div>
            <p className="eyebrow">Next project</p>
            <p className="mt-4 text-[clamp(2.75rem,8vw,7rem)] leading-[0.9] tracking-[-0.045em] transition-transform duration-700 group-hover:translate-x-3">
              {next.title}
              <span className="text-muted"> {next.tagline.toLowerCase()}</span>
            </p>
          </div>
          <span className="mb-3 hidden h-16 w-16 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 group-hover:rotate-45 group-hover:bg-ink group-hover:text-paper md:flex">
            <ArrowUpRight size={24} />
          </span>
        </Container>
      </Link>
    </article>
  );
}
