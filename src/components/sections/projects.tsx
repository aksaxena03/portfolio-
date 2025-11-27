"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/portfolio";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Projects() {
    return (
        <section id="projects" className="py-20 bg-[#020817]">
            <div className="container mx-auto px-4">
                <SectionHeading
                    title="Featured Projects"
                    subtitle="A selection of my recent work"
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.05 }}
                            style={{ willChange: "opacity, transform" }}
                        >
                            <Card className="h-full flex flex-col overflow-hidden hover:shadow-xl transition-all duration-300 group bg-[#0f172a] border-slate-800">
                                <div className="relative h-48 w-full overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-white">{project.title}</CardTitle>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {project.techStack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-xs font-medium px-2 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <CardDescription className="text-base text-slate-400">
                                        {project.description}
                                    </CardDescription>
                                </CardContent>
                                <CardFooter className="gap-4">
                                    <Button variant="outline" size="sm" className="w-full gap-2 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800" asChild>
                                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                                            <Github className="h-4 w-4" />
                                            Code
                                        </a>
                                    </Button>
                                    <Button size="sm" className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white" asChild>
                                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="h-4 w-4" />
                                            Demo
                                        </a>
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
