"use client";

import Image from "next/image";

export default function StalkerView() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-8">

            <div className="relative w-full max-w-lg aspect-video rounded-lg overflow-hidden border-2 border-red-900 shadow-2xl shadow-red-900/50">
                <Image
                    src="https://media1.tenor.com/m/x8v1oNUOmg4AAAAd/rickroll-roll.gif"
                    alt="Never Gonna Give You Up"
                    layout="fill"
                    objectFit="cover"
                    className="opacity-80 hover:opacity-100 transition-opacity duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-black/80 p-4">
                    <p className="text-red-500 font-mono tracking-widest text-lg animate-pulse">
                        I SEE YOU WATCHING...
                    </p>
                </div>
            </div>

            <div className="max-w-md space-y-4">
                <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-purple-600">
                    Why so curious?
                </h1>
                <p className="text-xl text-gray-400">
                    Don't stalk people online, it's not cool.
                    (But thanks for visiting my site anyway!)
                </p>
            </div>

        </div>
    );
}
