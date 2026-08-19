import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";

export default function EasterEgg({ show, onDismiss }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3 rounded-full border border-line bg-surface px-5 py-3 shadow-card-hover dark:border-dark-line dark:bg-dark-surface"
          role="status"
        >
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-sm font-medium text-ink dark:text-white">
            You found the flow. Row count: 1,284 and counting.
          </span>
          <button
            onClick={onDismiss}
            aria-label="Dismiss"
            className="ml-1 rounded-full p-1 text-ink-soft hover:bg-bg dark:text-slate-400 dark:hover:bg-white/5"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
