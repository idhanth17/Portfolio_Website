"use client";

import { Play, Info } from "lucide-react";
import Image from "next/image";

interface HeroProps {
    title: string;
    description: string;
    image: string;
}

export default function Hero({ title, description, image }: HeroProps) {
    return (
        <div className="relative h-[65vh] w-full flex items-center px-4 md:px-12 mb-8">
            {/* Background Image */}
            <div className="absolute inset-0 -z-10">
                <Image
                    src={image}
                    alt={title}
                    layout="fill"
                    objectFit="cover"
                    className="opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="max-w-xl space-y-4 animate-fade-in-up">
                <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg leading-tight">
                    {title}
                </h1>
                <p className="text-gray-200 text-sm md:text-lg drop-shadow-md">
                    {description}
                </p>

                <div className="flex items-center gap-3 pt-4">
                    <button className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded font-semibold hover:bg-white/80 transition-colors">
                        <Play size={20} fill="currentColor" /> Play Demo
                    </button>
                    <button className="flex items-center gap-2 bg-gray-500/70 text-white px-6 py-2 rounded font-semibold hover:bg-gray-500/50 transition-colors backdrop-blur-sm shadow-lg">
                        <Info size={20} /> More Info
                    </button>
                </div>
            </div>
        </div>
    );
}
