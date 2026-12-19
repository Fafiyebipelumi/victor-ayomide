import { ArrowUpRight } from "lucide-react";
import { education, experience, profile } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="pt-28 md:pt-44">
      <Container>
        <SectionHeader index="03" title="Experience" aside={`${profile.years} years in product design`} />

        <ol className="mt-6">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.05}>
              <li className="grid gap-3 border-b py-8 md:grid-cols-12 md:gap-6 md:py-10">
                <span className="text-[14px] tabular-nums text-muted md:col-span-3">{job.period}</span>
                <div className="md:col-span-4">
                  <h3 className="text-[22px] tracking-tight">{job.role}</h3>
                  <p className="mt-1 text-[15px] text-muted">
                    {job.company} · {job.location}
                  </p>
                </div>
                <ul className="space-y-2 text-[15px] leading-relaxed text-ink-soft md:col-span-5">
                  {job.points.map((point) => (
                    <li key={point} className="text-pretty">
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
          <Reveal>
            <li className="grid gap-3 border-b py-8 md:grid-cols-12 md:gap-6 md:py-10">
              <span className="text-[14px] tabular-nums text-muted md:col-span-3">{education.period}</span>
              <div className="md:col-span-4">
                <h3 className="text-[22px] tracking-tight">{education.degree}</h3>
                <p className="mt-1 text-[15px] text-muted">{education.school}</p>
              </div>
              <p className="text-[15px] text-ink-soft md:col-span-5">Education</p>
            </li>
          </Reveal>
        </ol>

        <Reveal className="mt-10">
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[15px]"
          >
            <span className="link-underline">Download full résumé (PDF)</span>
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
