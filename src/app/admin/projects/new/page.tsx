"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MoveLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";
import { createProject } from "@/app/actions";

export default function NewProjectPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        role: "Recruiter", // Default
        techStack: "",
        demoUrl: "",
        repoUrl: ""
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await createProject(formData);
            if (res.error) {
                setError(res.error);
            } else {
                router.push("/admin");
            }
        } catch {
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white p-8">
            <div className="max-w-2xl mx-auto space-y-8">
                <nav>
                    <Link href="/admin" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
                        <MoveLeft size={20} /> Back to Dashboard
                    </Link>
                </nav>

                <h1 className="text-3xl font-bold">Add New Project</h1>

                {error && (
                    <div className="bg-red-900/50 border border-red-700 text-red-200 p-4 rounded">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6 bg-zinc-900 p-6 rounded-xl border border-zinc-800">

                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Project Title</label>
                        <input
                            type="text"
                            required
                            className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded text-white focus:outline-none focus:border-blue-500"
                            placeholder="e.g. Portfolio Website"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>

                    {/* Role */}
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">For Profile</label>
                        <select
                            className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded text-white focus:outline-none focus:border-blue-500"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        >
                            <option value="Recruiter">Recruiter</option>
                            <option value="Friend">Friend</option>
                            <option value="Stalker">Stalker</option>
                            <option value="Random Guy">Random Guy</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
                        <textarea
                            required
                            rows={4}
                            className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded text-white focus:outline-none focus:border-blue-500"
                            placeholder="Describe what you built..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    {/* Tech Stack */}
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Tech Stack</label>
                        <input
                            type="text"
                            required
                            className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded text-white focus:outline-none focus:border-blue-500"
                            placeholder="e.g. React, Node.js, PostgreSQL (comma separated)"
                            value={formData.techStack}
                            onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                        />
                    </div>

                    {/* Links */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Demo URL (Optional)</label>
                            <input
                                type="url"
                                className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded text-white focus:outline-none focus:border-blue-500"
                                placeholder="https://..."
                                value={formData.demoUrl}
                                onChange={(e) => setFormData({ ...formData, demoUrl: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Repo URL (Optional)</label>
                            <input
                                type="url"
                                className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded text-white focus:outline-none focus:border-blue-500"
                                placeholder="https://github.com/..."
                                value={formData.repoUrl}
                                onChange={(e) => setFormData({ ...formData, repoUrl: e.target.value })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                        Save Project
                    </button>

                </form>
            </div>
        </div>
    );
}
