# Қыз Ұзату — invitation website

React, TypeScript, Tailwind CSS 4, Framer Motion, Lucide.

## Change the details

Everything is in `src/config/event.config.ts`: names, date and time, venue, programme, every text, and `showOrnaments: false` to remove the ornaments.

## Languages

The site opens in Kazakh, with an EN button in the menu bar. The guest's choice is remembered. To send someone the English version directly, add `?lang=en` to the address. Both texts are at the bottom of `event.config.ts`.

## Use your own video

Replace these files in `public/media`, keeping the names:

| File | Shape | Aim for |
| --- | --- | --- |
| `hero-beige-mobile.mp4` | vertical, 720×1280 | 8–15 s, under 2 MB, no sound |
| `hero-beige-desktop.mp4` | horizontal, 1280×720 | 8–15 s, under 4 MB, no sound |
| `hero-beige-mobile.jpg`, `hero-beige-desktop.jpg` | a still from each video | under 100 KB |
| `og-gold.jpg` | 1200×630 | the picture WhatsApp shows with the link |

`og-gold.jpg` is a picture, so redo it if the names or date change.

The film on the first screen is made from Мадина's photo. Text sits in the lower half on phones and on the left on wide screens, so keep the person near the top centre or on the right. `silk-*` and `ivory-*` are the moving backgrounds of the other sections.

## Turn on RSVP (Supabase)

1. Create a project at supabase.com.
2. Open SQL Editor, paste `supabase/schema.sql`, press Run.
3. Copy the project URL and the anon (publishable) key from the API settings.
4. Set them as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see below).

Answers appear in the `rsvps` table, totals in `rsvp_summary`. The public key can only add answers, never read them. Until the keys are set, the form tells guests that answers are not being accepted yet. Never put the `service_role` or secret key here.

The `guests` table is there for later: personal links, tables, sides.

## Publish on GitHub Pages

1. Push this folder to a repository, branch `main`.
2. Settings → Pages → Source: GitHub Actions.
3. Settings → Secrets and variables → Actions: add the two Supabase values as secrets. With your own domain, also add its full address as the variable `VITE_SITE_URL`.
4. Actions → Deploy to GitHub Pages → Run workflow. Later pushes publish by themselves.

## Run on a computer

```
npm install
cp .env.example .env.local   # fill in the values
npm run dev
```

## Where things are

```
src/config/        the one configuration file
src/components/    ui (shared parts), sections, rsvp
src/hooks/         countdown, video fade
src/services/      where answers are stored; swap the adapter to change it
supabase/          database tables and access rules
```
