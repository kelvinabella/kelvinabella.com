import type { Metadata } from "next";
import Image from "next/image";
import Page, { Section } from "~/components/Page";
import { site } from "~/content";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <Page title="About." lead="I'm Kelvin, a full-stack developer. Web, mostly. Curious, generally.">
      <div className="mb-10 grid gap-x-10 gap-y-6 md:grid-cols-[16rem_1fr]">
        <Image
          src="/images/kelvs.jpg"
          alt={`Portrait of ${site.name}`}
          width={256}
          height={256}
          className="aspect-square w-full max-w-64 rounded-3xl border border-line object-cover grayscale"
        />
        <div className="max-w-[58ch] space-y-4 text-lg">
          <p>Friends call me Kelvs. I&apos;m based in the {site.location}.</p>
          <p>My days are spent in .ts and .tsx files.{site.openToWork && " I'm open to work."}</p>
          <p>
            I&apos;ve been on GitHub since {site.githubSince}. Most of what I&apos;ve built lately lives behind
            private remotes, so the public repositories only show part of it.
          </p>
        </div>
      </div>
      <Section title="Stack">
        <ul className="flex flex-wrap gap-1.5">
          {site.stack.map(s => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Ping me about">
        <p>{site.pingMeAbout.join(", ")}</p>
      </Section>
      <Section title="Elsewhere">
        <p className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={site.github} className="link">
            GitHub
          </a>
          <a href={site.linkedin} className="link">
            LinkedIn
          </a>
          <a href={`mailto:${site.email}`} className="link">
            {site.email}
          </a>
        </p>
      </Section>
    </Page>
  );
}
