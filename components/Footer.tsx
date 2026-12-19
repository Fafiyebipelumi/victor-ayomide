import { ArrowUpRight } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { LocalTime } from "@/components/ui/LocalTime";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WordsReveal } from "@/components/motion/WordsReveal";

export function Footer() {
  return (
    <footer id="contact" className="relative bg-ink text-paper">
      <Container className="pb-10 pt-24 md:pt-36">
        <SectionHeader index="05" title="Contact" tone="dark" />

        <WordsReveal
          text="Let's build something calm together."
          muted={["calm"]}
          mutedClassName="text-paper/40"
          className="mt-14 max-w-5xl text-[clamp(2.75rem,8vw,7.5rem)] font-normal leading-[0.95] tracking-[-0.04em]"
        />

        <Reveal delay={0.4}>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-14 inline-flex items-center gap-4 border-b border-paper/25 pb-3 text-[clamp(1.25rem,3vw,2.25rem)] tracking-tight transition-colors hover:border-paper"
          >
            {profile.email}
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:rotate-45 md:h-12 md:w-12">
              <ArrowUpRight size={20} />
            </span>
          </a>
        </Reveal>

        <div className="mt-24 grid grid-cols-2 gap-10 md:mt-32 md:grid-cols-4">
          <div>
            <p className="eyebrow !text-paper/50">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-paper/80 transition-colors hover:text-paper"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-paper/50">Résumé</p>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-4 inline-block text-paper/80 transition-colors hover:text-paper"
            >
              Download PDF
            </a>
          </div>
          <div>
            <p className="eyebrow !text-paper/50">Based in</p>
            <p className="mt-4 text-paper/80">{profile.location}</p>
            <LocalTime className="text-paper/50 tabular-nums" />
          </div>
          <div>
            <p className="eyebrow !text-paper/50">Status</p>
            <p className="mt-4 flex items-center gap-2 text-paper/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
              </span>
              Open to new roles
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-paper/15 pt-6 text-sm text-paper/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {profile.name}</p>
          <a href="#top" className="link-underline w-fit hover:text-paper">
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
