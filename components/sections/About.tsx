"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";

export default function About() {
    return (
        <Section id="about" className="bg-card">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative aspect-square rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700"
                >
                    <img
                        src="https://image2url.com/r2/default/images/1770884279423-bf819c06-2b48-4b1a-b55a-2681345ea64e.jpg"
                        alt="Victor Ayomide"
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-accent mb-6">About Me</h2>
                    <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-balance">
                        Solving complex problems through <span className="text-muted-foreground">human-centered design.</span>
                    </h3>
                    <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                        <p>
                            With over 3 years of experience, I bridge the gap between user needs and business goals. My approach is rooted in empathy, research, and a relentless focus on simplicity.
                        </p>
                        <p>
                            I believe that great design is invisible, it should feel natural, intuitive, and empowering. From seed-stage startups to global enterprises, I've helped teams launch products that people love to use.
                        </p>
                        <p>
                            When I'm not pushing pixels, you'll find me exploring architecture or mentoring the next generation of designers.
                        </p>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
