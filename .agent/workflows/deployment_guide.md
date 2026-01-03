---
description: How to deploy the Portfolio to Vercel with Postgres
---

# Deploying to Vercel

1. **Push to GitHub**: Ensure your code is committed and pushed to a GitHub repository.

2. **Create Vercel Project**:
    - Import the repository in Vercel.
    - Framework Preset: `Next.js`.

3. **Configure Environment Variables**:
    - `DATABASE_URL`: Add your PostgreSQL connection string (e.g., from Neon or Vercel Postgres).
    - `NEXTAUTH_SECRET`: Generate a random string (e.g., `openssl rand -base64 32`).
    - `ADMIN_PASSWORD`: Set your desired admin password.
    - `NEXTAUTH_URL`: Set to your deployment URL (e.g., `https://your-project.vercel.app`) - crucial for NextAuth.

4. **Update Prisma Schema for Production**:
    - **IMPORTANT**: Before deploying, you must switch the datasource provider in `prisma/schema.prisma` from `sqlite` to `postgresql`.
    ```prisma
    datasource db {
      provider = "postgresql"
      url      = env("DATABASE_URL")
    }
    ```
    - Commit this change or use a separate branch for production.

5. **Build & Deploy**:
    - Vercel will automatically run `next build`.
    - It will also run `postinstall`. ensuring `prisma generate` is called.

6. **Database Migration**:
    - After deployment (or during build if you add a script), run the migration:
    - Go to Vercel Dashboard > Settings > General > Build & Development Settings > Install Command.
    - Override Install Command to: `npm install && npx prisma db push` (Only do this once to set up schema, or better, run it locally against the prod DB URL).
    - **Recommended**: Connect to your detailed prod DB URL locally and run:
      ```bash
      DATABASE_URL="your_prod_connection_string" npx prisma db push
      ```

7. **Verify**:
    - Visit the deployed URL.
    - Go to `/admin` and log in.
