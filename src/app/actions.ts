"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// --- PROJECT ACTIONS ---

export async function getProjectsForRole(roleName: string) {
    try {
        // If roleName is "all", return all (or specific logic)
        // For now, we will just fetch all and filter client side or fetch by relation if setup.
        // Given schema: Project <-> Profile(role)
        // We find the profile first, then its projects.

        // Fix: Case insensitivity for role name if needed
        const profile = await prisma.profile.findUnique({
            where: { role: roleName }, // Schema says role is unique string
            include: { projects: true }
        });

        if (!profile) {
            // Fallback: If no profile found (e.g. 'recruiter' might be 'Recruiter' in DB), try flexible matching or return empty
            // Ideally we seed profiles. For now, let's try finding by exact match or just return all for Recruiter if logic demands
            // If we just want all projects for now:
            if (roleName.toLowerCase() === 'recruiter') {
                return await prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
            }
            return [];
        }

        return profile.projects;
    } catch (e) {
        console.error("Get Projects Error", e);
        return [];
    }
}

export async function getAllProjects() {
    try {
        return await prisma.project.findMany({
            orderBy: { createdAt: "desc" },
        });
    } catch (e) {
        console.error("DB Error", e);
        return [];
    }
}

export async function createProject(data: {
    title: string;
    description: string;
    techStack: string;
    role: string; // e.g. "Recruiter"
    demoUrl?: string;
    repoUrl?: string;
}) {
    // 1. Validate
    if (!data.title || !data.description || !data.role) {
        return { error: "Missing required fields" };
    }

    try {
        // 2. Find or Create Profile to connect
        // We need to connect this project to a Profile.
        // Upsert the profile just in case it doesn't exist yet (e.g. first time adding to "Recruiter")

        // Note: Schema says Profile.role is unique.
        const profile = await prisma.profile.upsert({
            where: { role: data.role },
            update: {},
            create: {
                role: data.role,
                description: `Default description for ${data.role}`,
            }
        });

        // 3. Create Project
        await prisma.project.create({
            data: {
                title: data.title,
                description: data.description,
                techStack: data.techStack,
                demoUrl: data.demoUrl,
                repoUrl: data.repoUrl,
                profiles: {
                    connect: { id: profile.id }
                }
            }
        });

        revalidatePath("/admin");
        revalidatePath(`/browse/${data.role.toLowerCase()}`);
        return { success: true };

    } catch (e) {
        console.error("Create Project Error", e);
        return { error: "Failed to create project" };
    }
}

export async function deleteProject(id: string) {
    try {
        await prisma.project.delete({
            where: { id }
        });
        revalidatePath("/admin");
        revalidatePath("/browse/recruiter"); // broader revalidation might be needed
        return { success: true };
    } catch (e) {
        console.error("Delete Project Error", e);
        return { error: "Failed to delete project" };
    }
}


// --- BLOG ACTIONS ---

export async function createBlogPost(title: string, content: string) {
    if (!title || !content) return { error: "Missing fields" };

    const slug = title
        .toLowerCase()
        .replace(/ /g, "-")
        .replace(/[^\w-]+/g, "") + "-" + Date.now().toString().slice(-4); // Ensure uniqueness

    try {
        await prisma.blogPost.create({
            data: {
                title,
                content,
                slug,
                published: true,
                publishedAt: new Date(),
            },
        });
        revalidatePath("/admin");
        revalidatePath("/blogs");
        return { success: true };
    } catch (e) {
        console.error("Create Blog Error", e);
        return { error: "Failed to create post" };
    }
}

export async function deleteBlogPost(id: string) {
    try {
        await prisma.blogPost.delete({
            where: { id },
        });
        revalidatePath("/admin");
        revalidatePath("/blogs");
        return { success: true };
    } catch (e) {
        console.error("Delete Blog Error", e);
        return { error: "Failed to delete post" };
    }
}

export async function getBlogPosts() {
    try {
        const posts = await prisma.blogPost.findMany({
            orderBy: { createdAt: "desc" },
        });
        return posts;
    } catch (e) {
        console.error("Fetch Blog Error", e);
        return [];
    }
}

export async function getBlogPostBySlug(slug: string) {
    try {
        const post = await prisma.blogPost.findUnique({
            where: { slug }
        });
        return post;
    } catch (e) {
        console.error("Fetch Single Blog Error", e);
        return null;
    }
}

export async function getProjectById(id: string) {
    try {
        const project = await prisma.project.findUnique({
            where: { id }
        });
        return project;
    } catch (e) {
        console.error("Fetch Single Project Error", e);
        return null;
    }
}
