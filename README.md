# sauravkhare.com

Personal website for Saurav Khare. Built with Next.js App Router, Payload CMS, PostgreSQL, Tailwind CSS and static page caching.

## Requirements

- Node.js 24+
- pnpm 11+
- PostgreSQL
- Cloudinary account for media uploads

## Local setup

1. Install dependencies.

   ```bash
   pnpm install
   ```

2. Copy `.env.example` to `.env.local` and fill in the required values.

3. Run the migrations.

   ```bash
   pnpm migrate
   ```

4. Start the development server.

   ```bash
   pnpm dev
   ```

The site is available at `http://localhost:3000` and Payload admin at `http://localhost:3000/admin`.

## Content model

- **Pages:** Home Page, Writing Page, Archive and Résumé Page
- **Content:** Notes, Projects, Experiences and Technologies
- **Media:** Media and Documents
- **Settings:** Site Settings and Feature Flags
- **Admin:** Users

Aggregate page data is read through `lib/content.ts`. Published frontend pages are cached under one content tag. Payload collection and global hooks invalidate that tag after content changes, so the next refresh renders a complete updated page.

Feature flags control homepage sections and the archive overlay without deleting content. Navigation links pointing to disabled homepage anchors are removed automatically.

## Scripts

```bash
pnpm lint          # ESLint
pnpm typecheck     # TypeScript
pnpm test          # Vitest unit tests
pnpm build         # Production build
pnpm format:check  # Prettier check
```

## Database changes

Create migrations with:

```bash
pnpm migrate:create <descriptive_name>
```

Commit the generated migration files. Payload schema push is disabled; every environment uses migrations.
