# Hannan Abdullah — Portfolio

Personal portfolio for Hannan Abdullah, a self-taught web developer in Sharjah, UAE. It shows live client and personal projects, explains the services on offer and turns visitors into enquiries through a Resend-backed contact form.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- GSAP + ScrollTrigger for the hero intro and scroll reveals
- Resend + Zod for the contact form (client and server validation)
- No database, login or admin area

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The site runs without any environment variables. The contact form will show a clear message and ask visitors to email directly until `RESEND_API_KEY` is set.

## Contact form setup (Resend)

1. Create a free API key at [resend.com/api-keys](https://resend.com/api-keys) and put it in `.env.local` as `RESEND_API_KEY`.
2. For quick testing, leave `CONTACT_FROM_EMAIL` unset. Resend's test sender (`onboarding@resend.dev`) can deliver only to the email address that owns the Resend account. Set `CONTACT_TO_EMAIL` to that address if it is not `its.hannan.abdullah@gmail.com`.
3. For real visitors, verify your domain in Resend (Domains → Add Domain), then set `CONTACT_FROM_EMAIL` to a sender on that domain, for example `Hannan Portfolio <hello@hannan.dev>`.
4. Add the same variables in Vercel → Project → Settings → Environment Variables.
5. Optionally set `NEXT_PUBLIC_SITE_URL` to your custom domain so social share links use it. Without it, Vercel's deployment URL is used automatically.

The form posts to `src/app/api/contact/route.ts`. The server re-checks every field, escapes all values before building the email HTML, sets `replyTo` to the visitor's email address, and ignores submissions that fill the hidden honeypot field.

## Edit content

- **Projects:** `src/data/projects.ts` holds every project's title, description, tech, screenshot, links, category, year and featured flag. Add a screenshot to `public/images/projects/` and add an entry to the array.
- **Name, email, phone, GitHub and nav links:** `src/data/site.ts`.
- **Services and process steps:** `src/components/Services.tsx`.
- **Page title, description and social preview:** `src/app/layout.tsx` and `public/og.png`.

## Project structure

```
src/
  app/
    api/contact/route.ts   Contact form endpoint (Resend)
    globals.css            Tailwind theme, base styles and animations
    layout.tsx             Fonts and metadata
    page.tsx               Page composition
  components/
    ui/cursor-driven-particle-typography.tsx   Hero particle canvas
    Hero.tsx, Projects.tsx, Services.tsx, About.tsx, Contact.tsx, ContactForm.tsx, ...
  data/
    projects.ts            All project content
    site.ts                Shared contact details
  lib/
    contact-schema.ts      Zod schema shared by client and server
public/images/projects/    Project screenshots
```

## Checks

```bash
npm run build
npm run lint
```

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new). Next.js is detected automatically.
3. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` in the project settings (see above).
4. Deploy, then send a real test message through the live form.

## Notes

- The hero typography is adapted from [Componentry's Cursor Driven Particle Typography](https://componentry.dev/docs/components/cursor-driven-particle-typography). It is scaled to fit its container, paused off-screen, and shows a static frame for visitors who ask for reduced motion.
- Project screenshots were captured from the live project URLs. Replace them any time in `public/images/projects/`.
- Deployed project links belong to Hannan's own projects; the BarberShop project is not listed because its live URL sits behind a login.
