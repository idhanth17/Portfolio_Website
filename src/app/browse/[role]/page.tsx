import { notFound } from "next/navigation";
import Link from "next/link";
import { MoveLeft } from "lucide-react";

// Views
import RecruiterView from "@/components/views/RecruiterView";
import FriendView from "@/components/views/FriendView";
import StalkerView from "@/components/views/StalkerView";
import RandomGuyView from "@/components/views/RandomGuyView";
import { getProjectsForRole } from "@/app/actions";

// Next.js 15: params is a Promise
type Params = Promise<{ role: string }>;

export default async function BrowsePage({ params }: { params: Params }) {
    const { role } = await params;

    // Normalize logic
    const normalizedRole = role.toLowerCase();

    // Fetch Data
    // We try to fetch projects for this role. 
    // Even if it's 'friend', we fetch (might return nothing if friend has no projects connected).
    const projects = await getProjectsForRole(role);

    // Map roles to components
    const roleComponents: Record<string, React.ReactNode> = {
        recruiter: <RecruiterView projects={projects} />,
        friend: <FriendView />,
        stalker: <StalkerView />,
        random: <RandomGuyView />, // matches 'random' from page.tsx ID
    };

    const content = roleComponents[normalizedRole];

    if (!content) {
        // Handle "Random Guy" vs "random" mismatch or just 404
        if (role === "random-guy") return roleComponents["random"];
        return notFound();
    }

    return (
        <div className="min-h-screen bg-black pb-20 fade-in">
            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 px-6 py-4 bg-gradient-to-b from-black/90 to-transparent flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors group">
                    <MoveLeft className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium tracking-wide">Change Profile</span>
                </Link>
                {/* Optional: Add Logo or current role indicator */}
                <span className="text-xs uppercase tracking-widest text-zinc-500 border border-zinc-800 px-2 py-1 rounded">
                    Viewing as: {role}
                </span>
            </nav>

            <div className="pt-20">
                {content}
            </div>
        </div>
    );
}
