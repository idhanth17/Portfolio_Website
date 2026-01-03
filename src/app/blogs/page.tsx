import Link from "next/link";
import { MoveLeft, Calendar } from "lucide-react";
import { getBlogPosts } from "@/app/actions";

export default async function BlogsPage() {
    const blogs = await getBlogPosts();

    return (
        <div className="min-h-screen bg-black text-gray-200 p-6 md:p-12">
            <nav className="mb-12">
                <Link href="/browse/friend" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
                    <MoveLeft size={20} /> Back to Friend View
                </Link>
            </nav>

            <header className="mb-16 space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                    Thoughts & Ramblings
                </h1>
                <p className="text-xl text-gray-400">
                    Where I write about code, life, and everything in between.
                </p>
            </header>

            <div className="grid gap-8 max-w-4xl">
                {blogs.length === 0 ? (
                    <div className="p-8 border border-dashed border-zinc-700 rounded-xl text-center text-gray-500">
                        No posts published yet. Check back later!
                    </div>
                ) : (
                    blogs.map((blog) => (
                        <article key={blog.id} className="group border-b border-zinc-800 pb-8 hover:bg-zinc-900/40 p-6 rounded-xl transition-all">
                            <Link href={`/blogs/${blog.slug}`} className="block space-y-3">
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <Calendar size={14} />
                                        {new Date(blog.createdAt).toLocaleDateString()}
                                    </span>
                                    <span className="text-blue-500 font-medium group-hover:underline">Read Article</span>
                                </div>
                                <h2 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                    {blog.title}
                                </h2>
                                <p className="text-gray-400 line-clamp-2">
                                    {blog.content.substring(0, 150)}...
                                </p>
                            </Link>
                        </article>
                    ))
                )}
            </div>
        </div>
    );
}
