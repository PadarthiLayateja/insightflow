import { motion } from "framer-motion";
import { Sparkles, TrendingUp, LayoutDashboard, MessageSquareText } from "lucide-react";
import { features } from "../data/mockData";

const icons = [Sparkles, TrendingUp, LayoutDashboard, MessageSquareText];

export default function Features() {
  return (
    <section id="features" className="border-t border-line py-20 dark:border-dark-line sm:py-28">
      <div className="container-content">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <p className="text-sm font-semibold text-primary">Under the hood</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Four things it does before you ask
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {features.map((feature, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="group rounded-2xl border border-line bg-surface p-6 shadow-card transition-shadow hover:shadow-card-hover dark:border-dark-line dark:bg-dark-surface"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary dark:bg-primary/15">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                  {feature.description}
                </p>
                <p className="mt-4 font-mono text-xs text-accent">{feature.stat}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
