import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-[#020817] py-12 border-t border-white/10">
            <div className="container mx-auto px-4 flex flex-col items-center gap-6">
                <div className="flex items-center gap-6">
                    <Link
                        href="https://github.com/akhilsaxena"
                        target="_blank"
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <Github className="h-6 w-6" />
                        <span className="sr-only">GitHub</span>
                    </Link>
                    <Link
                        href="https://linkedin.com/in/akhilsaxena"
                        target="_blank"
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <Linkedin className="h-6 w-6" />
                        <span className="sr-only">LinkedIn</span>
                    </Link>
                    <Link
                        href="mailto:contact@akhilsaxena.dev"
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <Mail className="h-6 w-6" />
                        <span className="sr-only">Email</span>
                    </Link>
                </div>
                <p className="text-sm text-slate-500 text-center">
                    © {new Date().getFullYear()} Akhil Saxena. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
