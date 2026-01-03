import { notFound } from "next/navigation";
import Link from "next/link";
import { MoveLeft, ExternalLink, Github, Zap } from "lucide-react";
import { getProjectById } from "@/app/actions";
import Image from "next/image";

type Params = Promise<{ id: string }>;

export default async function ProjectDetailPage({ params }: { params: Params }) {
    const { id } = await params;
    const project = await getProjectById(id);

    if (!project) {
        return notFound();
    }

    return (
        <div className="min-h-screen bg-black text-white selection:bg-red-900 selection:text-white pb-20">
            {/* Hero Section with optional image or gradient */}
            <div className="relative h-[40vh] md:h-[50vh] bg-gradient-to-b from-zinc-800 to-black flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

                {project.image ? (
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover opacity-40"
                    />
                ) : (
                    <div className="text-9xl font-bold text-zinc-800 select-none animate-pulse">
                        {project.title.substring(0, 2).toUpperCase()}
                    </div>
                )}

                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" />

                <div className="relative z-10 text-center space-y-4 px-6">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
                        {project.title}
                    </h1>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 -mt-10 relative z-20">
                {/* Back Link */}
                <Link
                    href="/browse/recruiter" // Default back to recruiter view
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 bg-black/50 backdrop-blur px-4 py-2 rounded-full border border-zinc-800"
                >
                    <MoveLeft size={16} /> Back to Projects
                </Link>

                <div className="grid md:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-12">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-semibold text-red-500">Overview</h2>
                            <p className="text-lg text-gray-300 leading-relaxed whitespace-pre-wrap">
                                {project.description}
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-semibold text-red-500">Tech Stack</h2>
                            <div className="flex flex-wrap gap-3">
                                {project.techStack.split(',').map((tech) => (
                                    <div key={tech} className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-lg">
                                        <Zap size={16} className="text-yellow-500" />
                                        <span className="text-gray-200">{tech.trim()}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar / Actions */}
                    <div className="space-y-8">
                        <div className="bg-zinc-900/50 p-6 rounded-xl border border-zinc-800 space-y-6 sticky top-24">
                            <h3 className="font-bold text-xl text-white">Project Links</h3>

                            <div className="space-y-4">
                                {project.demoUrl ? (
                                    <a
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between w-full p-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all group"
                                    >
                                        <span className="font-medium">Live Demo</span>
                                        <ExternalLink size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </a>
                                ) : (
                                    <div className="p-4 bg-zinc-800 rounded-lg text-gray-500 text-sm flex justify-between">
                                        <span>No Demo Available</span>
                                    </div>
                                )}

                                {project.repoUrl ? (
                                    <a
                                        href={project.repoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between w-full p-4 bg-zinc-800 hover:bg-zinc-700 rounded-lg border border-zinc-700 transition-all group"
                                    >
                                        <span className="font-medium">Source Code</span>
                                        <Github size={20} className="group-hover:rotate-12 transition-transform" />
                                    </a>
                                ) : (
                                    <div className="p-4 bg-zinc-800 rounded-lg text-gray-500 text-sm flex justify-between">
                                        <span>No Repo Available</span>
                                    </div>
                                )}
                            </div>

                            <div className="pt-6 border-t border-zinc-800">
                                <p className="text-xs text-center text-gray-500 uppercase tracking-widest">
                                    Project ID: <span className="font-mono text-zinc-400">{project.id.slice(0, 8)}...</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
