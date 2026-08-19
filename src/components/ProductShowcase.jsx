import { motion } from "framer-motion";
import { ArrowRight, AlertTriangle, CheckCircle2 } from "lucide-react";

const messyRows = [
  { id: "#2201", customer: "j.rivera@mail", amount: "$412", date: "3/1", flag: "missing" },
  { id: "#2202", customer: "M. Chen", amount: "412", date: "2024-03-02", flag: "type" },
  { id: "#2201", customer: "j.rivera@mail", amount: "$412", date: "3/1", flag: "duplicate" },
  { id: "#2203", customer: "", amount: "$88.00", date: "3/3/24", flag: "missing" },
];

const cleanRows = [
  { id: "#2201", customer: "J. Rivera", amount: "$412.00", date: "Mar 1, 2024" },
  { id: "#2202", customer: "M. Chen", amount: "$412.00", date: "Mar 2, 2024" },
  { id: "#2203", customer: "Unlabeled", amount: "$88.00", date: "Mar 3, 2024" },
];

export default function ProductShowcase() {
  return (
    <section id="product" className="border-t border-line py-20 dark:border-dark-line sm:py-28">
      <div className="container-content">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <p className="text-sm font-semibold text-primary">What it actually does</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            The mess doesn't leave your inbox
          </h2>
          <p className="mt-3 text-ink-soft dark:text-slate-400">
            Sample dataset shown below — this is what happens to your file in the seconds after upload.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr]"
        >
          {/* Before */}
          <div className="rounded-2xl border border-line bg-surface p-1 shadow-card dark:border-dark-line dark:bg-dark-surface">
            <div className="flex items-center gap-2 px-4 py-3">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-slate-400">
                Raw upload &middot; orders.csv
              </span>
            </div>
            <div className="overflow-x-auto px-2 pb-2">
              <table className="w-full min-w-[420px] border-collapse text-left text-xs">
                <thead>
                  <tr className="text-ink-soft dark:text-slate-500">
                    <th className="px-3 py-2 font-medium">ID</th>
                    <th className="px-3 py-2 font-medium">Customer</th>
                    <th className="px-3 py-2 font-medium">Amount</th>
                    <th className="px-3 py-2 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody className="font-mono">
                  {messyRows.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-t border-line dark:border-dark-line ${
                        row.flag ? "bg-amber-50 dark:bg-amber-500/10" : ""
                      }`}
                    >
                      <td className="px-3 py-2 text-ink dark:text-white">{row.id}</td>
                      <td className="px-3 py-2 text-ink-soft dark:text-slate-400">
                        {row.customer || "—"}
                      </td>
                      <td className="px-3 py-2 text-ink-soft dark:text-slate-400">{row.amount}</td>
                      <td className="px-3 py-2 text-ink-soft dark:text-slate-400">{row.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-line px-4 py-2 text-[11px] text-amber-600 dark:border-dark-line dark:text-amber-400">
              3 issues found: 1 duplicate row, 1 missing value, inconsistent date format
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center py-2 lg:rotate-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-soft text-primary dark:bg-primary/15">
              <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
            </div>
          </div>

          {/* After */}
          <div className="rounded-2xl border border-accent/30 bg-surface p-1 shadow-card dark:border-accent/25 dark:bg-dark-surface">
            <div className="flex items-center gap-2 px-4 py-3">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-slate-400">
                Cleaned &middot; ready for analysis
              </span>
            </div>
            <div className="overflow-x-auto px-2 pb-2">
              <table className="w-full min-w-[380px] border-collapse text-left text-xs">
                <thead>
                  <tr className="text-ink-soft dark:text-slate-500">
                    <th className="px-3 py-2 font-medium">ID</th>
                    <th className="px-3 py-2 font-medium">Customer</th>
                    <th className="px-3 py-2 font-medium">Amount</th>
                    <th className="px-3 py-2 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody className="font-mono">
                  {cleanRows.map((row, i) => (
                    <tr key={i} className="border-t border-line dark:border-dark-line">
                      <td className="px-3 py-2 text-ink dark:text-white">{row.id}</td>
                      <td className="px-3 py-2 text-ink-soft dark:text-slate-400">{row.customer}</td>
                      <td className="px-3 py-2 text-ink-soft dark:text-slate-400">{row.amount}</td>
                      <td className="px-3 py-2 text-ink-soft dark:text-slate-400">{row.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-line px-4 py-2 text-[11px] text-accent dark:border-dark-line">
              Duplicate removed, types normalized, dates standardized
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
