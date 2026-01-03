"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Plus, LogOut, FileText, Code, Trash2 } from "lucide-react";
import Link from "next/link";
import { SessionProvider } from "next-auth/react";
import { getBlogPosts, deleteBlogPost, getAllProjects, deleteProject } from "@/app/actions";

function AdminDashboardContent() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [blogs, setBlogs] = useState<any[]>([]);
    const [projects, setProjects] = useState<any[]>([]);

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/api/auth/signin");
        }
    }, [status, router]);

    // Fetch data on load
    const loadData = async () => {
        const [blogRes, projectRes] = await Promise.all([
            getBlogPosts(),
            getAllProjects()
        ]);
        setBlogs(blogRes);
        setProjects(projectRes);
    };

    useEffect(() => {
        if (status === "authenticated") {
            loadData();
        }
    }, [status]);

    const handleDeleteBlog = async (id: string) => {
        if (confirm("Are you sure you want to delete this post?")) {
            await deleteBlogPost(id);
            loadData(); // Refresh list
        }
    };

    const handleDeleteProject = async (id: string) => {
        if (confirm("Are you sure you want to delete this project?")) {
            await deleteProject(id);
            loadData(); // Refresh list
        }
    };

    if (status === "loading") return <div className="p-10 text-white">Loading Admin...</div>;

    if (!session) return null;

    return (
        <div className="min-h-screen bg-zinc-900 text-white p-8">
            <div className="flex justify-between items-center mb-12 border-b border-gray-700 pb-4">
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <div className="flex items-center gap-4">
                    <span className="text-gray-400">Welcome, {session.user?.name}</span>
                    <button
                        onClick={() => signOut()}
                        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm transition-colors"
                    >
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Projects Management */}
                <div className="bg-zinc-800 p-6 rounded-lg border border-zinc-700">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <Code className="text-blue-400" /> Projects
                        </h2>
                        <Link href="/admin/projects/new" className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition flex items-center justify-center">
                            <Plus size={20} />
                        </Link>
                    </div>

                    <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                        {projects.length === 0 ? (
                            <p className="text-gray-400 text-sm">No projects found. Create one to get started.</p>
                        ) : (
                            projects.map((project) => (
                                <div key={project.id} className="flex justify-between items-center bg-zinc-900 p-4 rounded border border-zinc-700">
                                    <div>
                                        <h3 className="font-semibold">{project.title}</h3>
                                        <p className="text-xs text-gray-500">
                                            {project.role} • {new Date(project.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteProject(project.id)}
                                        className="text-red-500 hover:text-red-400 p-2"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Blog Management */}
                <div className="bg-zinc-800 p-6 rounded-lg border border-zinc-700">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <FileText className="text-green-400" /> Blog Posts
                        </h2>
                        <Link href="/admin/blog/new" className="bg-green-600 text-white p-2 rounded-full hover:bg-green-700 transition flex items-center justify-center">
                            <Plus size={20} />
                        </Link>
                    </div>

                    <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                        {blogs.length === 0 ? (
                            <p className="text-gray-400 text-sm">No blog posts found.</p>
                        ) : (
                            blogs.map((blog) => (
                                <div key={blog.id} className="flex justify-between items-center bg-zinc-900 p-4 rounded border border-zinc-700">
                                    <div>
                                        <h3 className="font-semibold">{blog.title}</h3>
                                        <p className="text-xs text-gray-500">
                                            {new Date(blog.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteBlog(blog.id)}
                                        className="text-red-500 hover:text-red-400 p-2"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function AdminPage() {
    return (
        <SessionProvider>
            <AdminDashboardContent />
        </SessionProvider>
    );
}
