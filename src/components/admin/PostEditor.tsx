"use client";

import { useState } from "react";
import { Save, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { createBlogPost } from "@/app/actions";
import { useRouter } from "next/navigation";

export default function PostEditor() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        if (!title || !content) {
            alert("Please fill in both title and content");
            return;
        }

        setLoading(true);
        const res = await createBlogPost(title, content);
        setLoading(false);

        if (res?.error) {
            alert(res.error);
        } else {
            router.push("/admin");
        }
    };

    return (
        <div className="min-h-screen bg-zinc-900 text-white p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <Link href="/admin" className="text-gray-400 hover:text-white flex items-center gap-2">
                    <ArrowLeft size={20} /> Back to Dashboard
                </Link>
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="flex items-center gap-2 bg-green-600 px-6 py-2 rounded font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                    {loading ? "Publishing..." : "Publish"}
                </button>
            </div>

            <div className="space-y-6">
                <div>
                    <label className="block text-gray-400 mb-2 text-sm uppercase tracking-wide">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full bg-zinc-800 border border-zinc-700 rounded p-4 text-2xl font-bold focus:outline-none focus:border-white transition-colors"
                        placeholder="Enter post title..."
                    />
                </div>

                <div>
                    <label className="block text-gray-400 mb-2 text-sm uppercase tracking-wide">Content (Markdown)</label>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full h-[60vh] bg-zinc-800 border border-zinc-700 rounded p-4 font-mono text-sm focus:outline-none focus:border-white transition-colors resize-none"
                        placeholder="# Start writing..."
                    />
                </div>
            </div>
        </div>
    );
}
