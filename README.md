# Rahul Kumar’s portfolio

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` and visit http://localhost:3000. Run `npm run build` to type-check and generate the static site in `out/`. Preview that directory with `python3 -m http.server 3000 --directory out`.

## Editing

- Edit **app/content.ts** for personal details, skills, social links, email, project summaries, stacks, source and demo URLs, diagram labels and the CareerConnect case study.
- Create **public/** if needed. Add **public/rahul-kumar.pdf** and set `person.resume` to `/rahul-kumar.pdf`. Set `person.email` to a plain email address.
- Add images such as **public/images/careerconnect.webp** and set the project's `screenshot` to `/images/careerconnect.webp`. Empty screenshot fields show diagrams. Empty links are omitted.
- The hero uses **app/PortraitScene.tsx** for its fallback and **app/Cloud.tsx** for the particle portrait. **app/portrait.ts** reads the particle field from the build environment and defaults to an RK monogram. To personalize it, run `node scripts/particles.mjs photo.jpg` with a square portrait on black. Save the resulting line in .env.local and set PARTICLE_LEVELS in the hosting dashboard. Particle shapes are public and can reveal the likeness. Keep the original image out of Git. **app/previews.ts** contains the two embedded project screenshots. **app/Blocks.tsx** handles the optional brick game.
- The home page is **app/page.tsx**. The case study is **app/work/careerconnect/page.tsx**. **app/Scene.tsx** handles the static fallback, **app/World.tsx** the WebGL scene and **app/art.ts** the panel artwork.

## Hosting

Vercel can use the Next.js preset. On Render use a static site with build command `npm ci && npm run build` and publish directory `out`. PARTICLE_LEVELS is optional.
