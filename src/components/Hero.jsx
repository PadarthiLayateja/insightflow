import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import DashboardMock from "./DashboardMock";
import FlowLine from "./FlowLine";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <FlowLine className="pointer-events-none absolute inset-x-0 top-20 h-40 w-full opacity-70 dark:opacity-40" />

      <div className="container-content relative pb-16 pt-16 sm:pt-20 lg:pb-24 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-soft dark:border-dark-line dark:bg-dark-surface dark:text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Now analyzing CSVs, XLSX, and Google Sheets exports
          </span>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Turn messy data into
            <br className="hidden sm:block" /> decisions
            <span className="text-primary"> — in minutes.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink-soft dark:text-slate-400 sm:text-lg">
            InsightFlow cleans, analyzes, and visualizes your data so you can
            focus on what the numbers actually mean.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#cta"
              className="group flex w-full items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-primary sm:w-auto"
            >
              Try InsightFlow
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#how-it-works"
              className="flex w-full items-center justify-center gap-2 rounded-md border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface dark:border-dark-line dark:text-white dark:hover:bg-white/5 sm:w-auto"
            >
              <PlayCircle className="h-4 w-4" />
              See how it works
            </a>
          </div>
        </motion.div>

        <div className="mx-auto mt-14 max-w-3xl">
          <DashboardMock delay={0.35} />
        </div>
      </div>
    </section>
  );
}
