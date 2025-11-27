"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/portfolio";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export function Experience() {
    return (
        <section id="education" className="py-20 bg-[#020817]">
            <div className="container mx-auto px-4">
                <SectionHeading
                    title="Education"
                    subtitle="My academic journey"
                />

                <div className="max-w-3xl mx-auto space-y-8">
                    {experience.map((job, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.05 }}
                            style={{ willChange: "opacity, transform" }}
                        >
                            <Card className="relative overflow-hidden border-l-4 border-l-blue-500 bg-[#0f172a] border-y-slate-800 border-r-slate-800">
                                <CardHeader>
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                                        <div>
                                            <CardTitle className="text-xl text-white">{job.role}</CardTitle>
                                            <p className="text-lg font-medium text-blue-400">
                                                {job.company}
                                            </p>
                                        </div>
                                        <span className="text-sm font-medium text-slate-400 bg-slate-800 px-3 py-1 rounded-full w-fit">
                                            {job.duration}
                                        </span>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <ul className="list-disc list-inside space-y-2 text-slate-400">
                                        {job.description.map((item, i) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
