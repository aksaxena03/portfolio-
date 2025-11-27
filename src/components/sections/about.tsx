"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { personalInfo } from "@/data/portfolio";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
    return (
        <section id="about" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <SectionHeading
                    title="About Me"
                    subtitle="Get to know me better"
                />

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    style={{ willChange: "opacity, transform" }}
                >
                    <div className="prose dark:prose-invert max-w-none">
                        {personalInfo.bio.split('\n\n').map((paragraph, index) => (
                            <p key={index} className="text-lg text-muted-foreground mb-4 leading-relaxed">
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <div className="mt-8">
                        <h3 className="text-lg font-semibold mb-4">Core Competencies</h3>
                        <div className="flex flex-wrap gap-2">
                            {personalInfo.competencies.map((skill, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    style={{ willChange: "opacity, transform" }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8"
                >
                    {personalInfo.metrics.map((metric, index) => (
                        <Card key={index} className="text-center border-none shadow-md bg-background/50">
                            <CardContent className="pt-6">
                                <h3 className="text-4xl font-bold text-primary mb-2">
                                    {metric.value}
                                </h3>
                                <p className="text-sm text-muted-foreground font-medium">
                                    {metric.label}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
