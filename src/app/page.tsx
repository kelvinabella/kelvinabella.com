import Image from "next/image";
import Link from "next/link";
import Arrow from "~/components/Arrow";
import { shell } from "~/components/Page";
import { site } from "~/content";

// Where each callout sits against the portrait, top to bottom.
const callouts = ["top-[10%]", "top-[32%]", "top-[54%]", "top-[76%]"];

export default function Home() {
  return (
    <main id="main" className={`${shell} pb-16`}>
      <div className="grid items-center gap-x-16 gap-y-10 py-10 lg:grid-cols-[5fr_7fr] lg:py-16">
        {/* Portrait with the stack called out, in the manner of an annotated figure. */}
        <figure className="relative mx-auto w-full max-w-md pl-[30%] lg:mx-0">
          <Image
            src="/images/kelvs.jpg"
            alt={`Portrait of ${site.name}`}
            width={450}
            height={450}
            priority
            className="aspect-square w-full rounded-3xl border border-line object-cover grayscale transition-[filter] duration-500 ease-out hover:grayscale-0"
          />
          <figcaption>
            <ul aria-label="Works in">
              {site.stack.map((s, i) => (
                <li key={s} className={`absolute right-[66%] flex items-center ${callouts[i]}`}>
                  <span className="tag">{s}</span>
                  <span aria-hidden className="h-px w-6 bg-tag sm:w-10" />
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>

        <div>
          <h1 className="display text-[clamp(2.5rem,6vw,4.25rem)]">
            {site.name},
            <br />
            full-stack developer.
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg">
            Web, mostly. Curious, generally. Based in the {site.location}. Ping me about{" "}
            {site.pingMeAbout.join(", or ")}.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
            <Link href="/projects" className="btn btn-primary">
              See projects <Arrow />
            </Link>
            <a href={`mailto:${site.email}`} className="btn">
              Email me
            </a>
            {site.openToWork && (
              <p className="flex items-center gap-2 text-sm text-muted">
                <span aria-hidden className="size-2 rounded-full bg-live" />
                Open to work
              </p>
            )}
          </div>
        </div>
      </div>

      <section aria-labelledby="work" className="border-t border-line pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="work" className="display text-3xl sm:text-[2.5rem]">
            Selected work.
          </h2>
          <Link href="/projects" className="link">
            All public projects
          </Link>
        </div>
        <div className="mt-6 border-y border-line">
          {site.selected.map((p, i) => (
            <Work key={p.name} p={p} first={i === 0} />
          ))}
        </div>
      </section>

      <section aria-labelledby="background" className="mt-12 grid gap-x-16 gap-y-4 border-t border-line pt-8 lg:grid-cols-[5fr_7fr]">
        <h2 id="background" className="display text-3xl sm:text-[2.5rem]">
          On GitHub since {site.githubSince}.
        </h2>
        <div className="max-w-[60ch] self-end">
          <p>
            Most of my recent work sits behind private remotes, so the public repositories are a partial picture.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/about" className="link">
              More about me
            </Link>
            <a href={site.github} className="link">
              GitHub
            </a>
            <a href={site.linkedin} className="link">
              LinkedIn
            </a>
          </p>
        </div>
      </section>

      <section aria-labelledby="reach" className="mt-12 border-t border-line pt-8">
        <h2 id="reach" className="text-muted">
          Get in touch
        </h2>
        <a
          href={`mailto:${site.email}`}
          className="display link mt-2 inline-block text-[clamp(1.35rem,5vw,3rem)] break-all"
        >
          {site.email}
        </a>
      </section>
    </main>
  );
}

// One row of the work list: screenshot, what it is, where to find it.
function Work({ p, first }: { p: (typeof site.selected)[number]; first: boolean }) {
  return (
    <article className="grid gap-x-10 gap-y-5 border-line py-7 not-first:border-t md:grid-cols-[18.75rem_1fr_auto] md:items-center">
      {/* The game screenshot is squarer than its frame, so it is shown whole on a matching dark ground. */}
      <a
        href={p.url}
        aria-label={`${p.name} on GitHub`}
        className={`group relative block aspect-[16/10] overflow-hidden border border-line ${first ? "bg-[#141414]" : ""}`}
      >
        <Image
          src={p.image}
          alt={`Screenshot of ${p.name}`}
          fill
          sizes="(min-width: 768px) 300px, 100vw"
          priority={first}
          className={`${first ? "object-contain" : "object-cover object-top"} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
        />
      </a>
      <div>
        <h3 className="display text-3xl">{p.name}</h3>
        <p className="mt-3 text-lg">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Built with">
          {p.tech.map(t => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <a href={p.url} className="link justify-self-start">
        View on GitHub
      </a>
    </article>
  );
}
