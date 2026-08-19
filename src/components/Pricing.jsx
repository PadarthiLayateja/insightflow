import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For trying InsightFlow on a real file.",
    features: ["1 active dataset", "Up to 5,000 rows", "Standard dashboard", "3 AI questions / day"],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$24",
    period: "/ month",
    description: "For individuals working with data regularly.",
    features: [
      "Unlimited datasets",
      "Up to 250,000 rows",
      "Custom dashboards",
      "Unlimited AI questions",
      "CSV & Excel export",
    ],
    cta: "Try InsightFlow",
    highlighted: true,
  },
  {
    name: "Team",
    price: "Contact us",
    period: "",
    description: "For small teams sharing dashboards.",
    features: ["Everything in Pro", "Shared workspaces", "Role-based access", "Priority support"],
    cta: "Talk to us",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-line py-20 dark:border-dark-line sm:py-28">
      <div className="container-content">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <p className="text-sm font-semibold text-primary">Pricing</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Simple, while we're early
          </h2>
          <p className="mt-3 text-ink-soft dark:text-slate-400">
            No annual lock-in. Cancel anytime.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={`rounded-2xl border p-6 ${
                tier.highlighted
                  ? "border-primary bg-ink text-white shadow-card-hover"
                  : "border-line bg-surface shadow-card dark:border-dark-line dark:bg-dark-surface"
              }`}
            >
              <h3 className="font-display text-lg font-semibold">{tier.name}</h3>
              <p
                className={`mt-1 text-sm ${
                  tier.highlighted ? "text-white/70" : "text-ink-soft dark:text-slate-400"
                }`}
              >
                {tier.description}
              </p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-mono text-3xl font-semibold">{tier.price}</span>
                {tier.period && (
                  <span
                    className={`text-sm ${
                      tier.highlighted ? "text-white/60" : "text-ink-soft dark:text-slate-400"
                    }`}
                  >
                    {tier.period}
                  </span>
                )}
              </div>
              <ul className="mt-6 space-y-2.5">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        tier.highlighted ? "text-accent" : "text-primary"
                      }`}
                    />
                    <span className={tier.highlighted ? "text-white/85" : "text-ink-soft dark:text-slate-400"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-7 block rounded-md px-4 py-2.5 text-center text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
                  tier.highlighted
                    ? "bg-white text-ink"
                    : "border border-line text-ink dark:border-dark-line dark:text-white"
                }`}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
