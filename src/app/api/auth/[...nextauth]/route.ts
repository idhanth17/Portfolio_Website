import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "Admin Access",
            credentials: {
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                // Simple Environment Variable Check
                const isValid = credentials?.password === process.env.ADMIN_PASSWORD;

                if (isValid) {
                    // Return a mock user object
                    return { id: "1", name: "Admin", email: "admin@portfolio.com" };
                }
                return null;
            },
        }),
    ],

    secret: process.env.NEXTAUTH_SECRET || "fallback-secret-dev-only",
});

export { handler as GET, handler as POST };
