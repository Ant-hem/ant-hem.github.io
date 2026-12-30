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

Keep source on `blog` and generated files on `gh-pages`. In GitHub Settings →
Pages, select **Deploy from a branch**, choose `gh-pages` and `/ (root)`, and
confirm the custom domain is `ahemery.dev`.

After committing and pushing your source changes, run `npm run deploy` from
a clean checkout. The script builds the site and publishes the contents of
`dist/` with a fast-forward push. It skips unchanged builds. GitHub Pages
then runs its own publishing job.
