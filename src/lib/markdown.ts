import { Marked } from "marked";
import { codeToHtml } from "shiki";

// Code blocks are coloured at build time with VS Code's own themes: Light+ and Dark+.
const marked = new Marked({
  async: true,
  async walkTokens(token) {
    if (token.type !== "code") return;
    const options = { themes: { light: "light-plus", dark: "dark-plus" } } as const;
    const html = await codeToHtml(token.text, { ...options, lang: token.lang || "text" }).catch(() =>
      // An unknown language falls back to plain text rather than failing the build.
      codeToHtml(token.text, { ...options, lang: "text" }),
    );
    Object.assign(token, { type: "html", text: html });
  },
});

/** Markdown from this repo's own `_posts` and `_cheatsheets` folders, so it is trusted. */
export const renderMarkdown = (markdown: string) => marked.parse(markdown) as Promise<string>;
