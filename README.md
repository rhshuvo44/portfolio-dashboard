# Nexus Admin Dashboard

A modern, premium admin dashboard template for managing every section of a developer portfolio website — built with **Next.js 15 (App Router), TypeScript, Tailwind CSS, and Shadcn UI**.

This is the **admin dashboard only**. It is a premium template ready for resale or integration into any portfolio project. It does not include the public-facing portfolio website or the backend API — it's built to be connected to a real backend later (see [Connecting a Real Backend](#connecting-a-real-backend) below). Right now, everything runs on realistic **mock data** held in memory, so the whole dashboard is fully interactive and works completely offline (no external network calls — even avatars and thumbnails are generated locally as inline SVGs).

---

## Tech Stack

| Layer              | Technology                                  |
|----------------------|------------------------------------------------|
| Framework            | Next.js 15 (App Router) + TypeScript            |
| Styling              | Tailwind CSS v4 + Shadcn UI (New York style)    |
| Forms & Validation   | React Hook Form + Zod                           |
| Data Fetching        | TanStack Query (React Query)                    |
| Tables               | TanStack Table                                  |
| Charts               | Recharts                                        |
| Animation            | Framer Motion                                   |
| Icons                | Lucide React                                    |
| HTTP Client          | Axios (pre-configured, ready for real API)      |
| Notifications        | Sonner (toasts)                                 |
| Theme                | next-themes (light / dark )                     |

---

## Project Structure

```
dashboard/
├── app/
│   ├── login/                  # Public auth pages
│   ├── forgot-password/
│   ├── reset-password/
│   ├── (dashboard)/            # Protected route group (auth-guarded layout)
│   │   ├── dashboard/          # Dashboard home (stats + charts)
│   │   ├── profile/
│   │   ├── skills/
│   │   ├── projects/
│   │   ├── experience/
│   │   ├── education/
│   │   ├── certifications/
│   │   ├── testimonials/
│   │   ├── messages/           # Inbox-style contact messages
│   │   └── settings/           # Website / SEO / Social / Theme tabs
│   ├── layout.tsx              # Root layout + providers
│   └── globals.css             # Tailwind v4 + Shadcn design tokens
├── components/
│   ├── ui/                     # Shadcn primitives (button, dialog, table, etc.)
│   ├── layout/                 # Sidebar, navbar, breadcrumb, notifications, user menu
│   ├── shared/                 # DataTable, StatsCard, EmptyState, ConfirmDialog, ImageUpload, etc.
│   ├── charts/                 # Recharts wrappers for the dashboard home
│   └── auth/                   # Shared auth page shell
├── features/                   # Feature-based hooks + form components per resource
│   ├── skills/  projects/  experience/  education/
│   ├── certifications/  testimonials/  messages/  profile/  settings/
│   └── dashboard/
├── services/                   # Mock "API" layer - one file per resource (see below)
├── providers/                  # Auth, Theme, React Query providers
├── hooks/                      # Generic hooks (useDebounce, useMediaQuery, etc.)
├── lib/
│   ├── mock-data/              # Realistic seed data for every resource
│   ├── validations/            # Zod schemas per form
│   ├── placeholder.ts          # Local SVG avatar/thumbnail generator (no network calls)
│   ├── mock-utils.ts           # Pagination/search/delay helpers for mock services
│   ├── api-client.ts           # Pre-configured Axios instance for the real backend
│   └── utils.ts                # cn() classname helper
├── types/                      # Shared TypeScript types/interfaces per resource
└── constants/                  # Nav items, categories, app-wide constants
```

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or whichever port you choose).

### Demo Login

The dashboard ships with mock authentication. Use these credentials on the login page:

```
Email:    admin@example.com
Password: demo123
```

Auth state is stored in `localStorage` and persists across reloads. Logging out clears it and redirects to `/login`.

---

## What's Included

- **Auth pages (UI only, mock logic):** Login, Forgot Password, Reset Password
- **Dashboard layout:** responsive sidebar, mobile sheet sidebar, top navbar, breadcrumb (derived from the URL), notification dropdown (shows unread messages), user dropdown, dark mode toggle
- **Dashboard home:** 5 stats cards (Projects, Skills, Certifications, Messages, Experience) with trend indicators, 3 charts (Portfolio Growth, Skills Overview, Visitors Overview) built with Recharts
- **Profile:** full form (name, designation, contact info, bio), profile photo upload, resume PDF upload, dynamic social links list
- **Skills:** data table with search, category filter, pagination, add/edit/delete via dialog, slider-based percentage input
- **Projects:** card grid with search, category filter, featured filter, pagination, add/edit/delete with thumbnail upload and a tag input for technologies
- **Experience / Education:** timeline-style CRUD UI
- **Certifications / Testimonials:** card grid CRUD with image upload and (for testimonials) a star rating input
- **Messages:** inbox-style master-detail layout with search, status filter (unread/read/archived), archive/delete actions, "Reply via Email" mailto link
- **Settings:** tabbed Website / SEO / Social / Theme settings forms
- **Shared components:** DataTable, StatsCard, EmptyState, Loading Skeletons, ConfirmDialog, FormDialog (modal), ImageUpload (drag & drop with preview), TagInput, StarRating, TimelineItem

Every list/grid page has loading skeletons and an empty state, and every destructive action (delete) goes through a confirmation dialog.

---

## Mock Data & the Service Layer

All data currently lives in `lib/mock-data/*.ts` and is served through `services/*.service.ts`. Each service file exposes async functions (`getSkills`, `createProject`, `deleteTestimonial`, etc.) that:

- Simulate network latency (`mockDelay()`) so loading states are visible and realistic
- Support search, filtering, sorting, and pagination entirely in-memory
- Persist changes for the lifetime of the browser tab (stored in a module-level variable, reset on full page reload)

This means **the entire dashboard is usable right now** — you can add, edit, and delete skills, projects, experience, etc. and see the UI update immediately, without any backend running.

### Local image placeholders

Profile photos, project thumbnails, certificate images, and testimonial avatars are generated **locally** as inline SVG data URIs (`lib/placeholder.ts`) — colored gradients with initials or labels, deterministic based on a seed string. This was a deliberate choice so the dashboard works fully offline with zero dependency on third-party image services.

When you connect uploads to a real backend, these placeholders will naturally be replaced by whatever URL Cloudinary (or your storage of choice) returns.

---

## Connecting a Real Backend

The codebase is structured so swapping mock data for a real API should only require editing the **service layer** — nothing in `app/`, `features/`, or `components/` should need to change, since they only ever import from `services/`.

### Steps

1. Set the API base URL in `.env.local`:
   ```
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1
   ```
   `lib/api-client.ts` already reads this and is pre-configured with:
   - A request interceptor that attaches the stored access token as a Bearer header
   - A response interceptor with a placeholder for 401/refresh-token handling
   - `withCredentials: true` for cookie-based auth if your backend uses it

2. In each `services/*.service.ts` file, replace the mock implementation with a real call through `apiClient`. Every mock function's signature and return shape already matches what a typical REST backend for this domain would return (see the comment block at the top of each service file for the exact suggested endpoint). For example, in `services/skills.service.ts`:

   ```ts
   // Before (mock):
   export async function getSkills(params) {
     await mockDelay();
     // ...filter/sort in-memory array...
   }

   // After (real API):
   export async function getSkills(params: SkillsListParams) {
     const { data } = await apiClient.get<ApiResponse<Skill[]>>("/skills", { params });
     return { data: data.data, pagination: data.meta!.pagination! };
   }
   ```

3. For file uploads (profile photo, resume, project thumbnails/gallery, certificate images, testimonial photos), switch from `URL.createObjectURL(file)` to a real `multipart/form-data` POST using `FormData` and `apiClient`.

4. Replace `services/auth.service.ts`'s mock login/logout/forgot/reset functions with real calls to your auth endpoints. `providers/auth-provider.tsx` already persists the returned user + token to `localStorage` and exposes `useAuth()` — no changes needed there.

5. Remove `lib/mock-data/*` and `lib/placeholder.ts` once they're no longer referenced (optional cleanup).

### Suggested REST API shape

The mock services were modeled after a conventional REST API:

```
POST   /auth/login | /auth/logout | /auth/forgot-password | /auth/reset-password
GET    /profile          PATCH /profile          POST /profile/image | /profile/resume
GET    /skills           POST /skills            PATCH /skills/:id     DELETE /skills/:id
GET    /projects         POST /projects          PATCH /projects/:id   DELETE /projects/:id
GET    /experience        ...same CRUD pattern... /education /certifications /testimonials
GET    /contact (messages) PATCH /contact/:id (status) DELETE /contact/:id
GET    /settings          PATCH /settings/website | /seo | /social | /theme
```

---

## Dark Mode

Implemented with `next-themes`. The toggle in the navbar supports Light / Dark / System. All Shadcn components and charts use CSS variables (`app/globals.css`) so they adapt automatically — no per-component dark mode logic needed.

## Responsiveness

The sidebar collapses into a slide-out sheet below the `lg` breakpoint, accessible via the hamburger icon in the navbar. All data tables, card grids, and forms reflow to single-column layouts on small screens.

---

## Scripts

| Command         | Description                          |
|-------------------|-----------------------------------------|
| `npm run dev`     | Start the development server            |
| `npm run build`   | Production build                        |
| `npm start`       | Run the production build                |
| `npm run lint`    | Run ESLint                              |

---

## Notes

- This dashboard was scaffolded with Next.js 15 + React 18 (pinned for stability) and Tailwind v4.
- Shadcn UI components were hand-configured (the `shadcn` CLI requires internet access to its registry, which wasn't available in the build environment) but follow the exact same conventions, file structure, and `components.json` config the CLI would generate — so the official CLI can still be used going forward to add any additional components.
- Lucide React's brand/logo icons (GitHub, Twitter, etc.) were removed in recent versions of the library; the Settings → Social tab and project cards use text labels / generic icons instead.
