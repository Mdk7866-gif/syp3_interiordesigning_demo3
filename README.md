# Form & Field Studio — Interior Design Demo

Responsive Next.js concept site for a fictional Ahmedabad interior design studio.

## Live website

[https://syp3-interiordesigning-demo3.vercel.app](https://syp3-interiordesigning-demo3.vercel.app)

This Vercel project is connected to GitHub. Commits pushed to the `main` branch trigger production deployments.

## Pages

- `/` — Projects, grouped into Architecture, Interior and Cultural Complexes
- `/projects/[slug]` — Project galleries, with 3–5 photographs each
- `/services` — Five services and a four-step process
- `/about` — Studio story, highlighted founder Neel Vora, and four team members
- `/testimonials` — Ten video-style stills; selecting one opens a notice that demo videos are unavailable
- `/awards` — Nine award images, grouped by year

Services, About, Testimonials, Awards and project pages use the same panel, card and colour system as the Projects page. The mobile navigation has a labeled menu control; testimonial thumbnails open a demo-video notice (no videos are provided).

## Credits and contact

Project, award and testimonial images are reference material from [Prashant Parmar Architect](https://prashantparmar.com/). The only on-site credit is the short footer line. They are not Form & Field commissions, clients or awards.

The studio, founder, team and written copy are fictional. About-page portraits and the studio image are AI-generated.

Call and WhatsApp use `+91 85112 74216`, set in `src/data/site.ts`. Footer Instagram, Facebook and LinkedIn URLs are sample links.

## Assets and structure

- `public/images/projects/` — Local WebP project photographs
- `public/images/about/` — Generated portraits and studio image
- `public/images/awards/`, `public/images/testimonials/` — Local WebP reference images
- `src/app/` — Routes, layout, favicon and global styles
- `src/components/` — Navigation, footer, contact buttons, testimonial gallery and page components
- `src/components/social_media_icon/` — Instagram, Facebook and LinkedIn marks
- `src/data/site.ts` — Studio, contact, navigation, social URLs, services, team and awards
- `src/data/projects.ts` — Project groups, facts, source links and images

## Image delivery

All 131 WebP files in `public/` were re-encoded, reducing their combined size from about 18.49 MB to 4.43 MB (roughly 76% smaller); dimensions are preserved. Five already-efficient files did not individually reach 75% reduction. The low quality settings may visibly reduce image quality; original files were replaced and are not backed up in the repository. `next.config.ts` sets `images.unoptimized: true` so files are served directly rather than using Vercel's image-optimization quota.

## Run and verify

```bash
npm install
npm run dev
npm run lint
npm run build
```
