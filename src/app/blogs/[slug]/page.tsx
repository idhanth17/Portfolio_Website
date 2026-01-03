import { notFound } from "next/navigation";
import Link from "next/link";
import { MoveLeft, Calendar } from "lucide-react";
import { getBlogPostBySlug } from "@/app/actions";

type Params = Promise<{ slug: string }>;

export default async function BlogPostPage({ params }: { params: Params }) {
    const { slug } = await params;
    const post = await getBlogPostBySlug(slug);

    if (!post) {
        return notFound();
    }

    return (
        <div className="min-h-screen bg-black text-gray-200 p-6 md:p-12 font-sans">
            <nav className="mb-8 max-w-3xl mx-auto">
                <Link href="/blogs" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                    <MoveLeft size={20} /> Back to Blogs
                </Link>
            </nav>

            <article className="max-w-3xl mx-auto space-y-8">
                <header className="space-y-4 border-b border-zinc-800 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                        {post.title}
                    </h1>
                    <div className="flex items-center gap-4 text-gray-500 text-sm">
                        <span className="flex items-center gap-1">
                            <Calendar size={16} />
                            {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                        {/* Add reading time or author if available */}
                    </div>
                </header>

                <div className="prose prose-invert prose-lg max-w-none whitespace-pre-wrap text-gray-300 leading-relaxed">
                    {post.content}
                </div>
            </article>
        </div>
    );
}
