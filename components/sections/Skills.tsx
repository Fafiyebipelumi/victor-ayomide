"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import {
    Figma,
    Cpu,
    Layers,
    Zap,
    Smartphone,
    Type,
    Palette,
    Search
} from "lucide-react";

const skillCategories = [
    {
        title: "UI Design",
        skills: ["Design Systems", "Visual Design", "Typography", "Iconography"],
        icon: Palette,
    },
    {
        title: "UX Research",
        skills: ["User Interviews", "Usability Testing", "Personas", "User Journeys"],
        icon: Search,
    },
    {
        title: "Prototyping",
        skills: ["High-Fidelity", "Interactive Flows", "Micro-interactions", "Framer"],
        icon: Zap,
    },
    
];

const tools = [
    "Figma", "Adobe CC", "Framer", "Webflow", "Storybook", "Notion", "Linear"
];

export default function Skills() {
    return (
        <Section id="skills" className="bg-card">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
                <div className="lg:col-span-1">
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-accent mb-6">Skills & Stack</h2>
                    <h3 className="text-4xl font-bold mb-8 leading-tight">
                        Comprehensive expertise in <span className="text-muted-foreground">modern digital product design.</span>
                    </h3>
                    <p className="text-muted-foreground text-lg mb-12">
                        I combine creative design thinking with technical engineering skills to build products that are both beautiful and functional.
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {tools.map((tool) => (
                            <span
                                key={tool}
                                className="px-4 py-2 rounded-full bg-background border border-border text-sm font-medium"
                            >
                                {tool}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-3xl bg-background border border-border shadow-sm"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center mb-6 text-accent">
                                <category.icon size={24} />
                            </div>
                            <h4 className="text-xl font-bold mb-6">{category.title}</h4>
                            <ul className="space-y-3">
                                {category.skills.map((skill) => (
                                    <li key={skill} className="flex items-center text-muted-foreground">
                                        <div className="w-1.5 h-1.5 rounded-full bg-accent/40 mr-3" />
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
