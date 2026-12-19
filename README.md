# Raviranjan Kumar’s portfolio

Next.js App Router, TypeScript, Tailwind CSS and Motion.

## Local development

Run `npm ci` and `npm run dev`, then open [localhost](http://localhost:3000).

## Production checks

Run `npm run lint`, `npm run build` and `npm start`. In a second terminal run `npm run smoke` against the running production server. Set `TEST_URL` to a local server URL when using a different port.

The smoke test checks the pages listed in the sitemap, internal links and anchors, PDF response, social image, favicon, robots file and missing project handling. Check external demos, contact drafts and responsive layouts separately.

## Content and deployment

- Edit `data/profile.ts` for email, profiles, experience and the default portfolio domain. Set `SITE_URL` before building to use another canonical origin, including the protocol.
- The public resume is served at `/resume.pdf`. If the PDF filename changes, update the rewrite in `next.config.ts`.
- Edit `data/projects.ts` to add projects. The first two appear on the home page. Add a matching cover in `components/Projects.tsx`. Omit unavailable demo and repository URLs.
- The contact form opens the visitor’s email client. No message is stored or submitted to the server.
- Deploy with a Next.js server or a compatible host that supports rewrites and redirects.
