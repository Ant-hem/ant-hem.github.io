# Antoine Hémery · [ahemery.dev](https://ahemery.dev)

Static Astro site. Use Node.js 24 and npm.

- Install dependencies with `npm ci`.
- Start a local server with `npm run dev`.
- Run `npm run build` and then `npm run preview` to check the production site.

## Writing

Add a Markdown file in `blog/_posts/` with a title, description, quoted ISO date and tags.
The filename and date determine the permalink. Keep them stable after publication.
Add an event name and YouTube ID using the optional `event` and `video` fields
to include a recording and list the post under Speaking. Save its 16:9 thumbnail as `public/talks/<video-id>.jpg`. Use `guest` for a co-speaker.
The About page lives in `blog/about/README.md`. Place static assets in `public/`.

## Deployment

Run `npm run build` to regenerate `docs/`. Review and commit the generated
files alongside your source changes. GitHub Pages publishes `docs/` when
you push to `master`. Keep static files such as `CNAME`, `.nojekyll`, and
`BingSiteAuth.xml` in `public/` so they survive each build.
