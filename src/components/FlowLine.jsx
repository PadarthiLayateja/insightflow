import { motion } from "framer-motion";

// The signature element: one continuous line that starts jagged (raw data)
// and resolves into a smooth curve (clean insight). This is the visual
// thesis of the product, used once, prominently, behind the hero.
export default function FlowLine({ className = "" }) {
  const path =
    "M -20 120 " +
    "L 40 60 L 80 150 L 120 40 L 160 130 L 200 70 L 240 110 " +
    "C 300 60, 340 140, 400 90 " +
    "C 460 50, 520 95, 600 70 " +
    "C 680 48, 760 60, 860 45 " +
    "C 950 32, 1040 40, 1140 30";

  return (
    <svg
      className={className}
      viewBox="0 0 1140 200"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d={path}
        stroke="url(#flowGradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
      />
      <defs>
        <linearGradient id="flowGradient" x1="0" y1="0" x2="1140" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="45%" stopColor="#2D5BFF" />
          <stop offset="100%" stopColor="#00C2A8" />
        </linearGradient>
      </defs>
    </svg>
  );
}
