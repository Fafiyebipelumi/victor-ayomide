"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const projects = [
    {
        title: "Amora",
        role: "Lead UI/UX Designer",
        outcome: "Increased user retention by 40%",
        image: "https://image2url.com/r2/default/images/1770839346683-0bd2ffd7-1162-43b4-8868-ca58c1fe561d.jpeg",
        color: "#ebf5ff",
        link: "https://www.figma.com/file/tW3NR5mz4UL1MqdWrI2h1h?type=design"
    },
    {
        title: "Roamly",
        role: "Senior Designer",
        outcome: "Redesigned mobile real estate for 100k+ users",
        image: "https://image2url.com/r2/default/images/1770839378226-e0654bc5-4085-478d-8044-a9e9fd9ae60e.jpeg",
        color: "#f3f4f6",
        link: "https://www.figma.com/file/5pSwFKd3MNOKv0EslAyoMO?type=design"
    },
    // {
    //     title: "Stellar SaaS",
    //     role: "Design Lead",
    //     outcome: "Streamlined workflow for creative teams",
    //     image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1600",
    //     color: "#fff7ed",
    // },
    // {
    //     title: "Lumina Health",
    //     role: "Product Designer",
    //     outcome: "Simplified patient management systems",
    //     image: "https://images.unsplash.com/photo-1576091160550-2173bdd99625?auto=format&fit=crop&q=80&w=1600",
    //     color: "#f0fdf4",
    // },
];

export default function Works() {
    return (
        <Section id="work" className="bg-background">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div className="max-w-2xl">
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">Selected Works</h2>
                    <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
                        Crafting digital solutions with <br className="hidden md:block" /> focus on <span className="text-muted-foreground">purpose and impact.</span>
                    </h3>
                </div>
                <Button variant="secondary" className="rounded-full">
                    View All Projects
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="group cursor-pointer"
                    >
                        <div
                            className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 bg-muted transition-transform duration-500 group-hover:scale-[0.98]"
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-0" />

                            <Link href={project.link} className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                                <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-black">
                                    <ArrowUpRight size={20} />
                                </div>
                            </Link>
                        </div>

                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="text-2xl font-bold mb-1 group-hover:text-accent transition-colors">{project.title}</h4>
                                <p className="text-muted-foreground font-medium">{project.role} • {project.outcome}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
