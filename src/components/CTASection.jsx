import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section id="cta" className="border-t border-line py-20 dark:border-dark-line sm:py-28">
      <div className="container-content">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl rounded-3xl border border-line bg-ink px-8 py-14 text-center dark:border-dark-line sm:px-16"
        >
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Your data already knows the answer.
          </h2>
          <p className="mt-3 text-white/70">Start exploring it.</p>
          <a
            href="#top"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Try InsightFlow
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
