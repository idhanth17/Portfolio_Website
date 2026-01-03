"use client";

import { Github, Linkedin, Mail, ExternalLink, Award } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

// Define interface based on Prisma model or usage
interface Project {
    id: string;
    title: string;
    description: string;
    techStack: string; // string based on schema
    demoUrl?: string | null;
    repoUrl?: string | null;
}

interface RecruiterViewProps {
    projects: Project[];
}

export default function RecruiterView({ projects }: RecruiterViewProps) {
    return (
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-20 text-gray-200">

            {/* Header / About */}
            <section className="space-y-6 animate-fade-in-up">
                <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                    Idhanth Kathik
                </h1>
                <div className="max-w-3xl space-y-4">
                    <p className="text-xl md:text-2xl leading-relaxed text-gray-300">
                        A passionate Full Stack Developer building scalable, cinematic web experiences and much more.
                    </p>
                    <div className="flex gap-4 pt-4">
                        <a href="https://github.com/idhanth17" target="_blank" className="flex items-center gap-2 hover:text-white transition-colors"><Github /> GitHub</a>
                        <a href="https://www.linkedin.com/in/idhanth-karthik-0b4192280/" target="_blank" className="flex items-center gap-2 hover:text-white transition-colors"><Linkedin /> LinkedIn</a>
                        <a href="mailto:idhanth05@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors"><Mail /> Email</a>
                    </div>
                </div>
            </section>

            {/* Education */}
            <section className="space-y-8">
                <h2 className="text-3xl font-semibold text-red-600 border-l-4 border-red-600 pl-4">Education</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-zinc-900/50 p-6 rounded border border-zinc-800 hover:border-zinc-600 transition-colors">
                        <h3 className="text-xl font-bold text-white">PSG College of Technology</h3>
                        <p className="text-gray-400">MSc Software Systems • 2023 - 2028</p>
                        <p className="mt-2 text-sm text-gray-500">CGPA: 8.1</p>
                    </div>
                    <div className="bg-zinc-900/50 p-6 rounded border border-zinc-800 hover:border-zinc-600 transition-colors">
                        <h3 className="text-xl font-bold text-white">Arsha Vidya Mandir</h3>
                        <p className="text-gray-400">Higher Secondary • 2023</p>
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section className="space-y-8">
                <h2 className="text-3xl font-semibold text-red-600 border-l-4 border-red-600 pl-4">Featured Projects</h2>
                {projects.length === 0 ? (
                    <p className="text-gray-500 italic">Projects coming soon...</p>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <Link key={project.id} href={`/projects/${project.id}`} className="block h-full transition-transform hover:scale-[1.02]">
                                <motion.div
                                    className="bg-zinc-900 rounded-lg overflow-hidden group border border-zinc-800 hover:border-zinc-600 transition-colors h-full flex flex-col"
                                >
                                    <div className="h-48 bg-zinc-800 relative flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900">
                                        <div className="text-zinc-600 font-bold text-2xl px-4 text-center">{project.title}</div>
                                    </div>
                                    <div className="p-6 space-y-4 flex-1 flex flex-col">
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-white group-hover:text-red-500 transition-colors">{project.title}</h3>
                                            <p className="text-sm text-gray-400 mt-2 line-clamp-3">
                                                {project.description}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-2 text-xs text-gray-500 font-mono mt-auto">
                                            {project.techStack.split(',').map((tech, i) => (
                                                <span key={i} className="bg-zinc-800 px-2 py-1 rounded">{tech.trim()}</span>
                                            ))}
                                        </div>

                                        <div className="flex gap-4 pt-4 mt-auto">
                                            {project.demoUrl && (
                                                <span className="flex items-center gap-1 text-sm text-white hover:text-red-500 z-10 relative">
                                                    <ExternalLink size={14} /> Demo
                                                </span>
                                            )}
                                            {project.repoUrl && (
                                                <span className="flex items-center gap-1 text-sm text-white hover:text-red-500 z-10 relative">
                                                    <Github size={14} /> Code
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>

            {/* Skills */}
            <section className="space-y-8">
                <h2 className="text-3xl font-semibold text-red-600 border-l-4 border-red-600 pl-4">Technical Skills</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-zinc-900/30 p-8 rounded-xl">
                    {[
                        { cat: "Languages", items: ["JavaScript", "C++", "Java", "Python"] },
                        { cat: "Frontend", items: ["React", "Next.js", "Tailwind"] },
                        { cat: "Backend", items: ["Node.js", "PostgreSQL", "Prisma"] },
                        { cat: "Tools", items: ["Git", "Docker", "Vercel"] },
                    ].map((skill, idx) => (
                        <div key={idx} className="space-y-4">
                            <h3 className="text-lg font-bold text-white uppercase tracking-wider">{skill.cat}</h3>
                            <ul className="space-y-2 text-gray-400">
                                {skill.items.map((item) => <li key={item} className="hover:text-red-500 transition-colors cursor-default">{item}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* Achievements */}
            <section className="space-y-8">
                <h2 className="text-3xl font-semibold text-red-600 border-l-4 border-red-600 pl-4">Achievements</h2>
                <div className="space-y-4">
                    <div className="flex items-start gap-4">
                        <Award className="text-yellow-500 shrink-0 mt-1" />
                        <div>
                            <h4 className="text-lg font-bold text-white">Best speaker Award</h4>
                            <p className="text-gray-400">Won 1st place in the Speakers Hive club.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Award className="text-blue-500 shrink-0 mt-1" />
                        <div>
                            <h4 className="text-lg font-bold text-white">Freelance Developer</h4>
                            <p className="text-gray-400">Created a fitness app for a client.</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
