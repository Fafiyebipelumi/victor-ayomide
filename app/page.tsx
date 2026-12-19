import Hero from "@/components/sections/Hero";
import Works from "@/components/sections/Works";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Capabilities from "@/components/sections/Capabilities";
import { ScrollMarquee } from "@/components/motion/ScrollMarquee";

export default function Home() {
  return (
    <>
      <Hero />
      <Works />
      <About />
      <ScrollMarquee
        top={["Product design", "UX research", "Design systems", "Prototyping", "Motion"]}
        bottom={["Planner", "Amora", "Roamly", "Lumic", "Chopstop", "Pagechap"]}
      />
      <Experience />
      <Capabilities />
    </>
  );
}
