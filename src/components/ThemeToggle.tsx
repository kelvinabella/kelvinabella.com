"use client";

const icon =
  "absolute transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

// Both icons render and CSS shows the one that applies, so there is no hydration mismatch.
export default function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark"
      className="relative grid size-9 cursor-pointer place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-fg active:scale-90"
      onClick={e => {
        const toggle = () => {
          const dark = document.documentElement.classList.toggle("dark");
          try {
            localStorage.theme = dark ? "dark" : "light";
          } catch {}
        };
        // Where supported, the new theme spreads out from the button in a circle.
        if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return toggle();
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        document.documentElement.style.setProperty("--reveal-x", `${left + width / 2}px`);
        document.documentElement.style.setProperty("--reveal-y", `${top + height / 2}px`);
        document.startViewTransition(toggle);
      }}
    >
      <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className={`${icon} dark:scale-50 dark:rotate-90 dark:opacity-0`}>
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
      </svg>
      <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className={`${icon} scale-50 -rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100`}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
