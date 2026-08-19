import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Sparkles, User } from "lucide-react";
import { aiConversation } from "../data/mockData";

function TypingAnswer({ text, start }) {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(reduceMotion ? text : "");

  useEffect(() => {
    if (!start || reduceMotion) return;
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, 14);
    return () => clearInterval(interval);
  }, [start, text, reduceMotion]);

  return (
    <p className="text-sm leading-relaxed text-ink dark:text-white">
      {shown}
      {start && shown.length < text.length && !reduceMotion && (
        <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-primary align-middle" />
      )}
    </p>
  );
}

export default function AIInsights() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="border-t border-line py-20 dark:border-dark-line sm:py-28">
      <div className="container-content grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold text-primary">Ask, don't dig</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Ask your data a question, get a grounded answer
          </h2>
          <p className="mt-4 text-ink-soft dark:text-slate-400">
            No pivot tables, no filtering by hand. Type what you want to know
            and InsightFlow answers using the rows in your file — not a
            generic summary.
          </p>
          <p className="mt-4 text-xs text-ink-soft dark:text-slate-500">
            Demo shown with a sample dataset. This illustrates the product interaction, not a live AI backend.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border border-line bg-surface p-5 shadow-card dark:border-dark-line dark:bg-dark-surface"
        >
          <div className="flex items-start justify-end gap-2.5">
            <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-ink px-4 py-2.5 text-sm text-white dark:bg-primary">
              {aiConversation.question}
            </div>
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-line text-ink-soft dark:bg-dark-line dark:text-slate-400">
              <User className="h-3.5 w-3.5" />
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary dark:bg-primary/15">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-line bg-bg px-4 py-2.5 dark:border-dark-line dark:bg-white/[0.04]">
              <TypingAnswer text={aiConversation.answer} start={inView} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
