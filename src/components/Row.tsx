"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

interface Item {
    id: string;
    title: string;
    image: string;
}

interface RowProps {
    title: string;
    items: Item[];
}

export default function Row({ title, items }: RowProps) {
    const rowRef = useRef<HTMLDivElement>(null);
    const [isMoved, setIsMoved] = useState(false);

    const handleClick = (direction: "left" | "right") => {
        setIsMoved(true);
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo = direction === "left"
                ? scrollLeft - clientWidth / 2
                : scrollLeft + clientWidth / 2;

            rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
        }
    };

    return (
        <div className="space-y-2 px-4 md:px-12 my-8 group">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-200 group-hover:text-white transition-colors duration-200">
                {title}
            </h2>

            <div className="relative group/row">
                <ChevronLeft
                    className={`absolute top-0 bottom-0 left-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover/row:opacity-100 ${!isMoved && "hidden"}`}
                    onClick={() => handleClick("left")}
                />

                <div
                    ref={rowRef}
                    className="flex items-center space-x-2.5 overflow-x-scroll no-scrollbar md:p-2"
                >
                    {items.map((item) => (
                        <motion.div
                            key={item.id}
                            className="relative h-28 min-w-[180px] cursor-pointer transition duration-200 ease-out md:h-36 md:min-w-[260px] md:hover:scale-105"
                        >
                            <Image
                                src={item.image}
                                layout="fill"
                                className="rounded-sm object-cover"
                                alt={item.title}
                            />
                            <div className="absolute inset-0 bg-black/30 hover:bg-transparent transition-colors rounded-sm" />
                            <p className="absolute bottom-2 left-2 text-xs md:text-sm font-bold text-white drop-shadow-md">
                                {item.title}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <ChevronRight
                    className="absolute top-0 bottom-0 right-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover/row:opacity-100"
                    onClick={() => handleClick("right")}
                />
            </div>
        </div>
    );
}
