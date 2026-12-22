export const shell = "mx-auto w-full max-w-[86rem] px-5 sm:px-10 lg:px-14";

/** Shared page frame: thin display title, optional lead, content. */
export default function Page({ title, lead, children }: { title: string; lead?: React.ReactNode; children: React.ReactNode }) {
  return (
    <main id="main" className={`${shell} pt-10 pb-16 sm:pt-14`}>
      <h1 className="display text-4xl sm:text-5xl">{title}</h1>
      {lead && <p className="mt-4 max-w-[56ch] text-lg">{lead}</p>}
      <div className="mt-10">{children}</div>
    </main>
  );
}

/** A labelled band: heading in the left column, content on the right. */
export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const id = title.toLowerCase().replace(/\W+/g, "-");
  return (
    <section aria-labelledby={id} className="grid gap-x-10 gap-y-3 border-t border-line py-7 md:grid-cols-[16rem_1fr]">
      <h2 id={id} className="text-xl font-semibold tracking-tight">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
