import type { Metadata, Viewport } from "next";
import { Albert_Sans } from "next/font/google";
import Script from "next/script";
import Header from "~/components/Header";
import { shell } from "~/components/Page";
import { site } from "~/content";
import "./globals.css";

const body = Albert_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  manifest: "/manifest.json",
  icons: {
    icon: "/images/favicons/favicon-196x196.png",
    apple: "/images/favicons/apple-touch-icon-152x152.png",
  },
  openGraph: {
    type: "website",
    url: site.url,
    title: site.name,
    description: site.description,
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f7" },
    { media: "(prefers-color-scheme: dark)", color: "#101010" },
  ],
};

// Runs before paint so a saved or system dark preference never flashes light.
const noFlash = `try{var t=localStorage.theme;if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")}catch(e){}`;

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={body.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlash }} />
      </head>
      <body className="flex min-h-svh flex-col font-sans leading-relaxed antialiased">
        <a href="#main" className="btn fixed top-4 left-4 z-10 -translate-y-[300%] focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        {children}
        <footer className="mt-auto border-t border-line">
          <div className={`${shell} flex flex-wrap justify-between gap-x-8 gap-y-2 py-5 text-sm text-muted`}>
            <span>
              © {new Date().getFullYear()} {site.name}
            </span>
            <span className="flex gap-5">
              <a href={site.github} className="link">
                GitHub
              </a>
              <a href={site.linkedin} className="link">
                LinkedIn
              </a>
              <a href={`mailto:${site.email}`} className="link">
                Email
              </a>
            </span>
          </div>
        </footer>
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${gaId}");`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
