"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "~/content";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const pathname = usePathname();
  const links = [{ href: "/", label: "Home" }, ...nav];
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex w-full max-w-[86rem] flex-wrap items-center gap-x-8 gap-y-1 px-5 py-3 sm:px-10 lg:px-14">
        <Link href="/" className="mr-auto py-2 text-sm font-semibold tracking-[0.22em] uppercase">
          {site.name}
        </Link>
        <nav aria-label="Main" className="order-last flex basis-full flex-wrap gap-x-5 md:order-none md:basis-auto md:gap-x-8">
          {links.map(item => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2 py-2 text-[0.95rem] transition-colors ${
                  active ? "font-semibold text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {active && <span aria-hidden className="size-1.5 rounded-full bg-live" />}
                {item.label}
              </Link>
            );
          })}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
