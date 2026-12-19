import { capabilities, process, tools } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { WordsReveal } from "@/components/motion/WordsReveal";

export default function Capabilities() {
  return (
    <section id="capabilities" className="pb-28 pt-28 md:pb-44 md:pt-44">
      <Container>
        <SectionHeader index="04" title="Capabilities" aside="What I bring" />

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-4">
            <WordsReveal
              as="p"
              text="From first sketch to final handoff, end to end."
              muted={["end", "to", "end."]}
              className="max-w-sm text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.12] tracking-[-0.025em]"
            />
          </div>

          <div className="grid gap-10 sm:grid-cols-3 md:col-span-8 md:gap-6">
            {capabilities.map((group, i) => (
              <Reveal key={group.title} delay={i * 0.06}>
                <h3 className="eyebrow !text-ink">{group.title}</h3>
                <ul className="mt-5 space-y-2.5 text-[16px] text-ink-soft">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-[18px] border bg-line sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
          {process.map((step, i) => (
            <div key={step.title} className="bg-paper">
              <Reveal delay={i * 0.1} className="flex h-full flex-col justify-between gap-12 p-7 md:p-8">
                <span className="text-[40px] font-light leading-none tracking-tight text-muted tabular-nums">0{i + 1}</span>
                <div>
                  <h3 className="text-[20px] tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft text-pretty">{step.text}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-3">
          <Reveal className="mr-3">
            <span className="eyebrow">Toolkit</span>
          </Reveal>
          {tools.map((tool, i) => (
            <Reveal key={tool} delay={0.05 * i} y={12}>
              <span className="block rounded-full border px-4 py-1.5 text-[14px] text-ink-soft">{tool}</span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
