"use client";

import Image from "next/image";
import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";

export default function FriendView() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-12 space-y-16 text-gray-200">

            <section className="text-center space-y-6">
                <div className="w-32 h-32 mx-auto bg-zinc-800 rounded-full overflow-hidden mb-6 border-4 border-blue-500 relative">
                    <Image
                        src="/profile.jpg"
                        alt="Idhanth"
                        fill
                        className="object-cover"
                    />
                </div>
                <h1 className="text-4xl font-bold text-white">Hey, I'm Idhanth! 👋</h1>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                    Just a tech enthusiast who loves coding, gaming, and exploring new places.
                    Welcome to my personal corner of the internet.
                </p>
            </section>

            {/* Blogs Link */}
            <section className="grid place-items-center">
                <Link
                    href="/blogs" // Assuming this route will exist or we show a list here
                    className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-blue-600 font-lg rounded-full hover:bg-blue-700 hover:scale-105 focus:outline-none ring-offset-2 focus:ring-2 ring-blue-400"
                >
                    Read My Thoughts
                </Link>
                <p className="mt-4 text-sm text-gray-500">Check out my latest ramblings on tech and life.</p>
            </section>

            {/* Hobbies */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-blue-400 text-center">Things I Love</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {["Gaming", "Coding", "Traveling", "Sci-Fi Movies", "Sitcoms", "Pickle Ball"].map((hobby) => (
                        <div key={hobby} className="bg-zinc-900 p-4 rounded text-center hover:bg-zinc-800 transition cursor-default">
                            {hobby}
                        </div>
                    ))}
                </div>
            </section>

            {/* Socials */}
            <section className="flex justify-center gap-8 pt-8 border-t border-zinc-800">
                <a href="https://www.instagram.com/1dhanth_05/" target="_blank" className="hover:text-pink-500 transition-colors transform hover:scale-110"><Instagram size={32} /></a>
                <a href="tel:+919876543210" className="hover:text-green-500 transition-colors transform hover:scale-110"><MessageCircle size={32} /></a>
            </section>

        </div>
    );
}
