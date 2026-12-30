const files = import.meta.glob("../blog/_posts/*.md", { eager: true });

export const posts = Object.entries(files)
  .map(([path, module]) => {
    const slug = path.split("/").pop().replace(/\.md$/, "");
    const meta = module.frontmatter;
    return {
      ...meta,
      Content: module.Content,
      url: "/" + meta.date.replaceAll("-", "/") + "/" + slug + "/",
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

export const tags = [...new Set(posts.flatMap((post) => post.tags))].sort();
export const talks = posts.filter((post) => post.video);
export const sections = {
  writing: "Writing",
  speaking: "Speaking",
  "open-source": "Open source",
  about: "About",
  tag: "Tags",
};
