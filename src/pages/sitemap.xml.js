import { posts, tags, sections } from "../posts";
export function GET({ site }) {
  const paths = [
    "/",
    ...posts.map((p) => p.url),
    ...tags.map((t) => "/tag/" + t + "/"),
    ...Object.keys(sections).map((s) => "/" + s + "/"),
  ];
  return new Response(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths
        .map((path) => "<url><loc>" + new URL(path, site).href + "</loc></url>")
        .join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
}
