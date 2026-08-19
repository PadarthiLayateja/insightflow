import { motion } from "framer-motion";
import { steps } from "../data/mockData";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-line py-20 dark:border-dark-line sm:py-28">
      <div className="container-content">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <p className="text-sm font-semibold text-primary">Start to finish</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Three steps, in that order
          </h2>
        </motion.div>

        <div className="relative mt-14">
          {/* connecting line — represents the pipeline, order matters here */}
          <div
            className="absolute left-6 top-6 hidden h-[calc(100%-3rem)] w-px bg-line dark:bg-dark-line sm:left-1/2 sm:block lg:left-auto lg:top-6 lg:h-px lg:w-[calc(100%-4rem)]"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="relative flex gap-4 lg:flex-col lg:gap-0"
              >
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-surface font-mono text-sm font-semibold text-ink dark:border-dark-line dark:bg-dark-surface dark:text-white">
                  {step.number}
                </span>
                <div className="lg:mt-5">
                  <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
