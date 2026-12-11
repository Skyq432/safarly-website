# Safarly Travels website + admin

The public website (Umrah, group trips and holidays from London and Lagos) and the staff admin area, in one Next.js app.

- **Website:** `/`, `/umrah`, `/holidays`, `/trips`, `/trips/[slug]` (+ `/book`), `/request-a-trip`, `/my-booking`, `/visa-assistance`, `/about`, `/faq`, `/contact`, `/privacy`, `/terms`
- **Admin:** `/admin`: trip requests, bookings, contact messages, and trips (with photo uploads). Staff sign in with Supabase Auth; the email must also be in the `staff` table.

Stack: Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind 4, Supabase (Postgres, Auth, Storage) over its REST API.

## Run it locally

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the Supabase URL and keys.
3. First time only, in Supabase → SQL Editor, run `supabase/schema.sql`, then `supabase/grants.sql`. Create a storage bucket `trip-images` (public, 6 MB, JPG/PNG/WebP).
4. Supabase → Authentication → Users → Add user (auto-confirm), then add that email to `public.staff`.
5. `npm run dev` (or `npm run build && npm start`) and open http://localhost:3000

## How data flows

- **Trips** are read with the publishable key (Row Level Security: published trips only) and cached for an hour; saving a trip in the admin area refreshes the site immediately (`updateTag("trips")`).
- **Forms** (`/api/request`, `/api/booking`, `/api/contact`) are checked on the server and written with the secret key. Visitors can't read or write those tables directly.
- **Photos** upload from the admin area to the `trip-images` bucket.

## Notes

- Interactive parts of the public pages are plain scripts in `public/js` (`home.js` for the homepage story, `site.js` for inner pages, `menu.js`).
- The secret key is used only in server code (`src/lib/db.ts`, admin actions). Never import it into client components.
- No payments and no passport details are taken on the site: bookings are provisional until the team confirms them.
