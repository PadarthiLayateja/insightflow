import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun, Waves } from "lucide-react";

const links = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar({ isDark, setIsDark }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled
          ? "border-line bg-surface/90 backdrop-blur dark:border-dark-line dark:bg-dark-bg/90"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="container-content flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ink text-white dark:bg-white dark:text-ink">
            <Waves className="h-4 w-4" strokeWidth={2.4} />
          </span>
          InsightFlow
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink dark:text-slate-400 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark mode"
            className="rounded-md p-2 text-ink-soft transition-colors hover:bg-bg hover:text-ink dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href="#signin"
            className="text-sm font-medium text-ink-soft transition-colors hover:text-ink dark:text-slate-400 dark:hover:text-white"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-primary"
          >
            Try InsightFlow
          </a>
        </div>

        <button
          className="p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-surface px-6 pb-6 pt-2 dark:border-dark-line dark:bg-dark-bg md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-sm font-medium text-ink-soft hover:bg-bg dark:text-slate-400 dark:hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#signin"
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-3 text-sm font-medium text-ink-soft hover:bg-bg dark:text-slate-400 dark:hover:bg-white/5"
            >
              Sign in
            </a>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-md bg-ink px-4 py-3 text-center text-sm font-semibold text-white dark:bg-primary"
            >
              Try InsightFlow
            </a>
            <button
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle dark mode"
              className="rounded-md border border-line p-3 text-ink-soft dark:border-dark-line dark:text-slate-400"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
