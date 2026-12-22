import type { Metadata } from "next";
import Link from "next/link";
import Page from "~/components/Page";
import { getCheatsheets, sectionAnchor as anchor } from "~/lib/posts";
import { renderMarkdown } from "~/lib/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => getCheatsheets().map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return getCheatsheets().find(s => s.slug === slug)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const sheet = await find(params);
  return { title: sheet.title, description: sheet.summary };
}

export default async function Cheatsheet({ params }: Props) {
  const sheet = await find(params);
  return (
    <Page title={`${sheet.title}.`} lead={sheet.summary}>
      <p className="-mt-4 text-sm text-muted">
        <Link href="/cheatsheets" className="link">
          Cheatsheets
        </Link>{" "}
        / {sheet.group}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-x-12 lg:grid-cols-[15rem_minmax(0,1fr)]">
        {/* Small screens get a wrapping row of pills; large screens a sticky numbered list. */}
        <nav aria-label="Sections" className="lg:sticky lg:top-6 lg:self-start">
          <ul className="flex flex-wrap gap-1.5 lg:hidden">
            {sheet.sections.map(s => (
              <li key={s.title}>
                <a href={`#${anchor(s.title)}`} className="tag tag-quiet hover:text-fg">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
          <ol className="hidden overflow-hidden rounded-3xl border border-line bg-surface lg:block">
            {sheet.sections.map((s, i) => (
              <li key={s.title} className="border-line not-first:border-t">
                <a
                  href={`#${anchor(s.title)}`}
                  className="flex items-baseline gap-3 px-5 py-3 font-medium transition-colors hover:bg-bg"
                >
                  <span className="w-5 text-sm font-normal text-muted tabular-nums">{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 min-w-0 lg:mt-0">
          {sheet.sections.map(async (s, i) => {
            // Rules come first in each block, then its code sample.
            const cut = s.body.indexOf("```");
            const rules = cut < 0 ? s.body : s.body.slice(0, cut);
            const code = cut < 0 ? "" : s.body.slice(cut);
            return (
              <section
                key={s.title}
                id={anchor(s.title)}
                aria-labelledby={`${anchor(s.title)}-title`}
                className="scroll-mt-6 border-t border-line py-10 first:border-t-0 first:pt-0"
              >
                <h2 id={`${anchor(s.title)}-title`} className="display flex items-baseline gap-4 text-2xl sm:text-3xl">
                  <span className="text-base font-normal tracking-normal text-muted tabular-nums">{i + 1}</span>
                  {s.title}
                </h2>
                {/* Markdown comes from this repo's own _cheatsheets folder, so it is trusted. */}
                <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-6 min-[1400px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                  <div
                    className="prose max-w-[60ch] min-w-0 prose-ul:my-0 prose-li:my-2"
                    dangerouslySetInnerHTML={{ __html: await renderMarkdown(rules) }}
                  />
                  {code && (
                    <div
                      className="prose max-w-none min-w-0 prose-pre:my-0 prose-pre:text-sm prose-pre:leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: await renderMarkdown(code) }}
                    />
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </Page>
  );
}
