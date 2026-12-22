import type { Metadata } from "next";
import Page from "~/components/Page";
import { site } from "~/content";

export const metadata: Metadata = { title: "Projects" };

type Repo = {
  name: string;
  fork: boolean;
  html_url: string;
  homepage: string | null;
  description: string | null;
  pushed_at: string;
};

// Repo descriptions follow "<what it is>. This project is built using <tech, tech>".
async function getProjects() {
  try {
    const res = await fetch(`https://api.github.com/users/kelvinabella/repos?sort=pushed&per_page=100&type=owner`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const repos: Repo[] = await res.json();
    return repos
      .filter(r => !r.fork && r.description && r.description !== r.name)
      .map(r => {
        const [description, tech = ""] = r.description!.split(/\.? This project is built using /);
        return {
          name: r.name,
          description,
          tech,
          year: r.pushed_at.slice(0, 4),
          code: r.html_url,
          live: r.homepage?.startsWith("http") && !r.homepage.includes("github.com/") ? r.homepage : null,
        };
      });
  } catch {
    return [];
  }
}

export default async function Projects() {
  const projects = await getProjects();
  return (
    <Page title="Projects." lead="Public repositories, most recently updated first, straight from GitHub.">
      {projects.length === 0 ? (
        <p>
          GitHub didn&apos;t answer just now. See the list on{" "}
          <a href={`${site.github}?tab=repositories`} className="link">
            github.com/kelvinabella
          </a>
          .
        </p>
      ) : (
        <ul className="border-y border-line">
          {projects.map(p => (
            <li
              key={p.name}
              className="grid gap-x-8 gap-y-1 border-line py-4 not-first:border-t md:grid-cols-[3rem_minmax(0,16rem)_1fr_auto] md:items-baseline"
            >
              <span className="text-sm text-muted tabular-nums">{p.year}</span>
              <h2 className="font-semibold tracking-tight break-words">{p.name}</h2>
              <div>
                {p.description.toLowerCase() !== p.name.toLowerCase() && <p>{p.description}.</p>}
                {p.tech && (
                  <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Built with">
                    {p.tech.split(",").map(t => (
                      <li key={t} className="tag tag-quiet">
                        {t.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <p className="flex gap-4 text-sm">
                {p.live && (
                  <a href={p.live} className="link" aria-label={`${p.name} live site`}>
                    Live
                  </a>
                )}
                <a href={p.code} className="link" aria-label={`${p.name} source code`}>
                  Code
                </a>
              </p>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}
