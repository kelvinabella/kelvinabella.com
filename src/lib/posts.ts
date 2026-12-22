import fs from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const dir = join(process.cwd(), "_posts");

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string;
  coverImage: string;
  content: string;
};

export function getPost(slug: string): Post {
  const { data, content } = matter(fs.readFileSync(join(dir, `${slug}.md`), "utf8"));
  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "",
    excerpt: data.excerpt ?? "",
    tags: data.tags ?? "",
    coverImage: data.coverImage ?? "",
    content,
  };
}

export function getAllPosts(): Post[] {
  return fs
    .readdirSync(dir)
    .filter(f => f.endsWith(".md"))
    .map(f => getPost(f.replace(/\.md$/, "")))
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(iso));

const sheetsDir = join(process.cwd(), "_cheatsheets");

/**
 * Cheatsheets are markdown files in `_cheatsheets/`; each `## heading` becomes one block.
 * Frontmatter: title, group (sheets with the same group are listed together), summary, order.
 */
export function getCheatsheets() {
  return fs
    .readdirSync(sheetsDir)
    .filter(f => f.endsWith(".md"))
    .map(f => {
      const { data, content } = matter(fs.readFileSync(join(sheetsDir, f), "utf8"));
      // shortcut: splits on any line starting "## ", so a code sample cannot contain one; parse with marked.lexer if that is ever needed.
      const sections = content
        .split(/^## /m)
        .slice(1)
        .map(block => {
          const [title, ...body] = block.split("\n");
          return { title: title.trim(), body: body.join("\n") };
        });
      return {
        slug: f.replace(/\.md$/, ""),
        title: (data.title as string) ?? f,
        group: (data.group as string) ?? "General",
        summary: (data.summary as string) ?? "",
        order: (data.order as number) ?? 99,
        sections,
      };
    })
    .sort((a, b) => a.order - b.order);
}

/** The in-page id for a cheatsheet block, shared by the index links and the sheet page. */
export const sectionAnchor = (title: string) => title.toLowerCase().replace(/\W+/g, "-");
