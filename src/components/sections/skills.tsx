"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { skills } from "@/data/portfolio";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Skills() {
    const categories = [
        { id: "languages", label: "Languages", items: skills.languages },
        { id: "frontend", label: "Frontend", items: skills.frontend },
        { id: "backend", label: "Backend", items: skills.backend },
        { id: "security", label: "Security", items: skills.security },
        { id: "database", label: "Databases", items: skills.database },
        { id: "devops", label: "DevOps", items: skills.devops },
        { id: "tools", label: "Tools", items: skills.tools },
    ];

    return (
        <section id="skills" className="py-20 bg-[#020817]">
            <div className="container mx-auto px-4">
                <SectionHeading
                    title="Technical Skills"
                    subtitle="Technologies I work with"
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.05 }}
                            style={{ willChange: "opacity, transform" }}
                        >
                            <Card className="h-full hover:shadow-lg transition-shadow bg-[#0f172a] border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-lg text-blue-400">
                                        {category.label}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                        {category.items.map((skill) => (
                                            <span
                                                key={skill}
                                                className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
