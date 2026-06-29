# Ratnesh Portfolio

This is a modern Next.js portfolio for Ratnesh Singh, focused on AI, IoT, machine learning, embedded systems, and full-stack development projects.

## Highlights

- Animated portfolio landing page with profile, skills, projects, experience, and contact sections.
- Project showcase for AI, computer vision, NLP, IoT, and web development work.
- Skill groups with progress indicators across programming, AI/ML, IoT, and tooling.
- Responsive UI built for desktop and mobile presentation.
- Framer Motion interactions and Lucide icons.
- Public assets for project thumbnails and personal branding.

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | Next.js, React, TypeScript |
| Styling | Tailwind CSS, Radix UI, shadcn/ui patterns |
| Animation | Framer Motion |
| Icons | Lucide React |
| Data layer | Prisma and SQLite-ready schema |

## Project Structure

```text
portfolio/
├── prisma/schema.prisma       # Basic user/post schema for future dynamic content
├── public/                    # Avatar, logo, and project images
├── src/app/page.tsx           # Main portfolio experience
├── src/app/layout.tsx         # App metadata and shell
├── src/components/ui/         # Reusable UI primitives
└── src/lib/                   # Shared utilities
```

## Getting Started

```bash
git clone https://github.com/rs9313399-dot/portfolio.git
cd portfolio
bun install
bun run dev
```

Open `http://localhost:3000`.

## Useful Scripts

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the development server |
| `bun run build` | Build the production app |
| `bun run start` | Start the production server |
| `bun run lint` | Run lint checks |
| `bun run db:push` | Sync the Prisma schema if database features are used |

## Customization

- Edit `src/app/page.tsx` to update profile content, skills, stats, and project cards.
- Replace files in `public/` to update project images and branding.
- Update metadata in `src/app/layout.tsx` before deployment.

## Author

Built by [Ratnesh Singh](https://github.com/rs9313399-dot).

