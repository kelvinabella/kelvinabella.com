import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "~/components/Arrow";
import Page from "~/components/Page";
import { getCheatsheets, sectionAnchor } from "~/lib/posts";

export const metadata: Metadata = {
  title: "Cheatsheets",
  description: "Short reference notes, grouped by topic.",
};

const groupId = (group: string) => `group-${sectionAnchor(group)}`;

export default function Cheatsheets() {
  const groups = [...Map.groupBy(getCheatsheets(), s => s.group)];
  return (
    <Page title="Cheatsheets." lead="Short reference notes I keep coming back to. Jump straight to a section.">
      <nav aria-label="Groups" className="-mt-4 flex flex-wrap gap-1.5">
        {groups.map(([group, sheets]) => (
          <a key={group} href={`#${groupId(group)}`} className="tag">
            {group} · {sheets.length}
          </a>
        ))}
      </nav>

      {groups.map(([group, sheets]) => (
        <section key={group} id={groupId(group)} aria-labelledby={`${groupId(group)}-title`} className="mt-12 scroll-mt-6">
          <h2 id={`${groupId(group)}-title`} className="display text-3xl sm:text-[2.5rem]">
            {group}.
          </h2>
          <ul className="mt-5 space-y-5">
            {sheets.map(sheet => (
              <li
                key={sheet.slug}
                className="grid overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-[minmax(0,22rem)_1fr]"
              >
                <Link
                  href={`/cheatsheets/${sheet.slug}`}
                  className="group flex flex-col p-6 transition-colors hover:bg-bg sm:p-8"
                >
                  <h3 className="display text-2xl sm:text-3xl">{sheet.title}</h3>
                  {sheet.summary && <p className="mt-3 text-muted">{sheet.summary}</p>}
                  <p className="mt-auto flex items-center gap-3 pt-8 font-medium">
                    Open sheet <Arrow />
                  </p>
                </Link>
                <ol className="-mr-px -mb-px grid auto-rows-fr border-t border-line sm:grid-cols-2 lg:border-t-0 lg:border-l xl:grid-cols-3">
                  {sheet.sections.map((s, i) => (
                    <li key={s.title} className="border-b border-line sm:border-r">
                      <Link
                        href={`/cheatsheets/${sheet.slug}#${sectionAnchor(s.title)}`}
                        className="flex h-full items-baseline gap-3 px-6 py-4 transition-colors hover:bg-bg"
                      >
                        <span className="w-5 text-sm text-muted tabular-nums">{i + 1}</span>
                        <span className="font-medium">{s.title}</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Page>
  );
}
