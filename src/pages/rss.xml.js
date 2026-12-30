import rss from "@astrojs/rss";
import { posts } from "../posts";
export function GET({ site }) {
  return rss({
    site,
    title: "Antoine Hémery",
    description: "Search engines, databases and software performance",
    items: posts.map(({ title, description, date, url }) => ({
      title,
      description,
      pubDate: new Date(date),
      link: url,
    })),
  });
}
