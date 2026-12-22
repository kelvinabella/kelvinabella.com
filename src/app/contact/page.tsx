import type { Metadata } from "next";
import Page, { Section } from "~/components/Page";
import { site } from "~/content";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <Page
      title="Get in touch."
      lead={`Ping me about ${site.pingMeAbout.join(", or ")}.${site.openToWork ? " I'm open to work." : ""}`}
    >
      <Section title="Email">
        <a href={`mailto:${site.email}`} className="display link text-[clamp(1.35rem,4.5vw,2.75rem)] break-all">
          {site.email}
        </a>
      </Section>
      <Section title="Elsewhere">
        <p className="flex gap-6">
          <a href={site.github} className="link">
            GitHub
          </a>
          <a href={site.linkedin} className="link">
            LinkedIn
          </a>
        </p>
      </Section>
    </Page>
  );
}
