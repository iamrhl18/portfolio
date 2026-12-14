# Rahul Kumar’s portfolio

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` and visit http://localhost:3000. Run `npm run build` to type-check and generate the static site in `out/`. Preview that directory with `python3 -m http.server 3000 --directory out`.

## Editing

- Edit **app/content.ts** for personal details, skills, social links, email, project summaries, stacks, source and demo URLs, diagram labels and the CareerConnect case study.
- Create **public/** if needed. Add **public/rahul-kumar.pdf** and set `person.resume` to `/rahul-kumar.pdf`. Set `person.email` to a plain email address.
- Add images such as **public/images/careerconnect.webp** and set the project's `screenshot` to `/images/careerconnect.webp`. Empty screenshot fields show diagrams. Empty links are omitted.
- The home page is **app/page.tsx**. The case study is **app/work/careerconnect/page.tsx**. **app/Scene.tsx** handles the static fallback, **app/World.tsx** the WebGL scene and **app/art.ts** the panel artwork.

## Hosting

Vercel can use the Next.js preset. On Render use a static site with build command `npm ci && npm run build` and publish directory `out`. There are no required environment variables.
