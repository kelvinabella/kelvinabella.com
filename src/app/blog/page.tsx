import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Arrow from "~/components/Arrow";
import Page from "~/components/Page";
import { formatDate, getAllPosts, getCheatsheets } from "~/lib/posts";

export const metadata: Metadata = { title: "Blog" };

export default function Blog() {
  const [latest, ...older] = getAllPosts();
  const sheets = getCheatsheets();
  if (!latest) return <Page title="Blog." lead="Nothing published yet.">{null}</Page>;
  return (
    <Page title="Blog." lead="Notes on building for the web.">
      <Link
        href={`/blog/${latest.slug}`}
        className="group grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-2"
      >
        {latest.coverImage && (
          <div className="relative aspect-[2/1] overflow-hidden md:aspect-auto md:min-h-80">
            <Image
              src={latest.coverImage}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        )}
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <p className="text-sm text-muted">
            <time dateTime={latest.date}>{formatDate(latest.date)}</time>
            {latest.tags && ` · ${latest.tags}`}
          </p>
          <h2 className="display mt-2 text-3xl sm:text-[2.5rem]">{latest.title}</h2>
          <p className="mt-4 max-w-[52ch] text-muted">{latest.excerpt}</p>
          <p className="mt-6 flex items-center gap-3 font-medium">
            Read post <Arrow />
          </p>
        </div>
      </Link>

      {older.length > 0 && (
        <ul className="mt-10 border-y border-line">
          {older.map(post => (
            <li key={post.slug} className="border-line not-first:border-t">
              <Link href={`/blog/${post.slug}`} className="group block py-5">
                <p className="text-sm text-muted">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  {post.tags && ` · ${post.tags}`}
                </p>
                <h2 className="display mt-1 text-2xl decoration-1 group-hover:underline">{post.title}</h2>
                <p className="mt-2 max-w-[65ch] text-muted">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <section aria-labelledby="sheets" className="mt-12 border-t border-line pt-8">
        <h2 id="sheets" className="display text-3xl">
          Cheatsheets.
        </h2>
        <ul className="mt-4 border-y border-line">
          {sheets.map(sheet => (
            <li key={sheet.slug} className="border-line not-first:border-t">
              <Link
                href={`/cheatsheets/${sheet.slug}`}
                className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-4"
              >
                <span className="text-xl font-semibold tracking-tight group-hover:underline">{sheet.title}</span>
                <span className="text-muted">{sheet.sections.map(s => s.title).join(" · ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
