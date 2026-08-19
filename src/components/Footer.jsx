import { Waves } from "lucide-react";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line dark:border-dark-line">
      <div className="container-content grid grid-cols-2 gap-8 py-12 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <a href="#top" className="flex items-center gap-2 font-display text-base font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-ink text-white dark:bg-white dark:text-ink">
              <Waves className="h-3.5 w-3.5" strokeWidth={2.4} />
            </span>
            InsightFlow
          </a>
          <p className="mt-3 text-sm text-ink-soft dark:text-slate-400">
            Turn messy data into decisions.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-ink dark:text-white">{col.title}</h4>
            <ul className="mt-3 space-y-2">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-soft transition-colors hover:text-ink dark:text-slate-400 dark:hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line py-6 dark:border-dark-line">
        <p className="container-content text-xs text-ink-soft dark:text-slate-500">
          &copy; {new Date().getFullYear()} InsightFlow. Built for demonstration purposes.
        </p>
      </div>
    </footer>
  );
}
