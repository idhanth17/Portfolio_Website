"use client";

import { useState } from "react";
import ProfileCard from "@/components/ProfileCard";
import Scene from "@/components/3d/Scene";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

// Mock Data for now - will plug into DB later
const PROFILES = [
  { id: "recruiter", name: "Recruiter", role: "Recruiter", color: "#E50914" },
  { id: "friend", name: "Friend", role: "Friend", color: "#2ea1e6" },
  { id: "stalker", name: "Stalker", role: "Stalker", color: "#ffffff" },
  { id: "random", name: "Random Guy", role: "Random Guy", color: "#F5C518" },
];

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleProfileSelect = (profileId: string) => {
    setLoading(true);
    // Simulate loading/auth delay
    setTimeout(() => {
      router.push(`/browse/${profileId}`);
    }, 800);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen relative overflow-hidden">
      {/* 3D Background */}
      <Scene />

      <div className="z-10 flex flex-col items-center animate-fade-in">
        <h1 className="text-3xl md:text-5xl font-medium mb-8 md:mb-12 text-white drop-shadow-lg tracking-wide">
          Who's watching?
        </h1>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 px-4">
          {PROFILES.map((profile) => (
            <ProfileCard
              key={profile.id}
              {...profile}
              onClick={() => handleProfileSelect(profile.id)}
            />
          ))}
        </div>


      </div>

      {/* Cinematic Loader Overlay */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black z-50 flex items-center justify-center"
        >
          <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
        </motion.div>
      )}
    </main>
  );
}
