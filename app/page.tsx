import Hero from "@/components/sections/Hero";
import Works from "@/components/sections/Works";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Skills from "@/components/sections/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <Works />
      <About />
      <Process />
      <Skills />
      {/* Other sections will be added here */}
    </>
  );
}
