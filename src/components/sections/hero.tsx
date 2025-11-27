"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/portfolio";

export function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-[#020817]">
            <div className="container mx-auto px-4 flex flex-col items-center text-center gap-8 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    style={{ willChange: "opacity, transform" }}
                    className="max-w-4xl"
                >
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-white">
                        Hi, I&apos;m <span className="text-blue-500">Akhil Saxena</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-400 font-light mb-8 max-w-2xl mx-auto">
                        Full Stack Developer building scalable applications with React, Next.js, and Node.js.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
                    style={{ willChange: "opacity, transform" }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <Button
                        size="lg"
                        className="gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-full"
                        onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        View Projects
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="gap-2 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 px-8 py-6 text-lg rounded-full"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Contact Me
                    </Button>
                    <a href={personalInfo.resume} download="Akhil_Saxena_Resume.pdf" target="_blank" rel="noopener noreferrer">
                        <Button
                            size="lg"
                            variant="outline"
                            className="gap-2 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 px-8 py-6 text-lg rounded-full"
                        >
                            <Download className="w-5 h-5" />
                            Download Resume
                        </Button>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
