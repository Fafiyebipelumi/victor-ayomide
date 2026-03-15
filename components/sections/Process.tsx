"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Search, PenTool, Layout, Rocket } from "lucide-react";

const steps = [
    {
        title: "Discover",
        description: "Deep dive into the problem space through user research, stakeholder interviews, and data analysis.",
        icon: Search,
        color: "bg-blue-500/10 text-blue-500",
    },
    {
        title: "Define",
        description: "Synthesizing insights to create user personas, journey maps, and a clear product strategy.",
        icon: PenTool,
        color: "bg-purple-500/10 text-purple-500",
    },
    {
        title: "Design",
        description: "Iterative prototyping from low-fidelity wireframes to high-fidelity, interactive design systems.",
        icon: Layout,
        color: "bg-pink-500/10 text-pink-500",
    },
    {
        title: "Deliver",
        description: "Meticulous handoff to engineering with full documentation and continuous QA support.",
        icon: Rocket,
        color: "bg-orange-500/10 text-orange-500",
    },
];

export default function Process() {
    return (
        <Section id="process" className="bg-background">
            <div className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">The Process</h2>
                <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">A structured approach to <span className="text-muted-foreground">innovation.</span></h3>
                <p className="text-muted-foreground text-lg">My workflow is designed to ensure consistency, scalability, and measurable results at every stage of the product lifecycle.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((step, index) => (
                    <motion.div
                        key={step.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="p-8 rounded-3xl bg-card border border-border hover:border-accent/30 transition-colors group"
                    >
                        <div className={`w-14 h-14 rounded-2xl ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                            <step.icon size={28} />
                        </div>
                        <h4 className="text-xl font-bold mb-4">{step.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
