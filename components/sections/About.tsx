import { education, profile } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { ScrollText } from "@/components/motion/ScrollText";

export default function About() {
  return (
    <section id="about" className="pt-28 md:pt-44">
      <Container>
        <SectionHeader index="02" title="About" aside="Designer & engineer" />

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-4">
            <ParallaxImage
              src="/images/victor.jpg"
              alt="Portrait of Victor Ayomide Awesu"
              sizes="(min-width: 768px) 33vw, 100vw"
              className="group aspect-[4/5] rounded-[18px] md:rounded-[22px]"
              imageClassName="object-[50%_70%] grayscale transition-[filter] duration-1000 group-hover:grayscale-0"
            />
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <ScrollText
              text="I design products that feel quiet, obvious and easy to trust, so people can get on with their day."
              className="text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-balance"
            />

            <Reveal delay={0.1}>
              <div className="mt-10 grid gap-6 text-[16px] leading-relaxed text-ink-soft sm:grid-cols-2 md:mt-14">
                <p className="text-pretty">
                  I&apos;m a product designer based in Lagos with {profile.years} years of experience shaping mobile and
                  web products: client work at Pagechap, and independent products like Planner, Roamly and Amora.
                </p>
                <p className="text-pretty">
                  My Computer Engineering background means I think in systems: reusable components, clear states and
                  handoff files developers enjoy working from. I sweat hierarchy, accessibility and the small details.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t pt-8 md:mt-16 md:grid-cols-3">
                <div>
                  <dt className="eyebrow">Based in</dt>
                  <dd className="mt-2 text-[15px]">{profile.location}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Education</dt>
                  <dd className="mt-2 text-[15px]">
                    {education.degree}
                    <span className="block text-muted">{education.school}</span>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow">Focus</dt>
                  <dd className="mt-2 text-[15px]">Product design, UX &amp; design systems</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
