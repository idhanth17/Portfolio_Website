"use client";

import { motion } from "framer-motion";
import { User, Shield, Smile, Eye } from "lucide-react";
import Image from "next/image";

interface ProfileCardProps {
    name: string;
    role: string;
    image?: string;
    color?: string;
    onClick: () => void;
}

const iconMap: Record<string, any> = {
    Recruiter: User,
    Friend: Smile,
    Stalker: Eye,
    Admin: Shield,
};

export default function ProfileCard({ name, role, image, color = "#E50914", onClick }: ProfileCardProps) {
    const Icon = iconMap[role] || Smile;

    return (
        <motion.div
            className="group flex flex-col items-center gap-3 cursor-pointer"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={onClick}
        >
            <div
                className="w-32 h-32 md:w-40 md:h-40 rounded-md overflow-hidden border-2 border-transparent group-hover:border-white transition-all duration-300 relative bg-zinc-800 flex items-center justify-center"
                style={{ borderColor: "transparent" }}
            >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {image ? (
                    <Image src={image} alt={name} layout="fill" objectFit="cover" />
                ) : (
                    <Icon size={64} color={color} className="opacity-80 group-hover:opacity-100 transition-opacity" />
                )}
            </div>

            <div className="text-center">
                <h3 className="text-gray-400 group-hover:text-white transition-colors text-lg md:text-xl font-medium">
                    {name}
                </h3>
            </div>
        </motion.div>
    );
}
