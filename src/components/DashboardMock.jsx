import { motion } from "framer-motion";
import { TrendingUp, Sparkles, Users, CheckCircle2 } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  BarChart,
  Bar,
  YAxis,
} from "recharts";
import { sampleKPIs, revenueTrend, conversionBySource, aiInsight } from "../data/mockData";

const kpis = [
  {
    label: "Revenue",
    value: `$${sampleKPIs.revenue.toLocaleString()}`,
    icon: TrendingUp,
    tint: "text-primary",
  },
  {
    label: "Growth",
    value: `+${sampleKPIs.growth}%`,
    icon: Sparkles,
    tint: "text-accent",
  },
  {
    label: "Conversion",
    value: `${sampleKPIs.conversion}%`,
    icon: CheckCircle2,
    tint: "text-primary",
  },
  {
    label: "Active customers",
    value: sampleKPIs.activeCustomers.toLocaleString(),
    icon: Users,
    tint: "text-accent",
  },
];

export default function DashboardMock({ delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className="w-full rounded-2xl border border-line bg-surface shadow-card dark:border-dark-line dark:bg-dark-surface overflow-hidden"
    >
      {/* Window chrome + label */}
      <div className="flex items-center justify-between border-b border-line dark:border-dark-line px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line dark:bg-dark-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line dark:bg-dark-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line dark:bg-dark-line" />
        </div>
        <span className="font-mono text-[11px] tracking-wide text-ink-soft dark:text-slate-400">
          q3-performance.csv &middot; sample dataset
        </span>
        <span className="text-[11px] font-medium text-accent">Live</span>
      </div>

      <div className="p-4 sm:p-5">
        {/* KPI row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-line bg-bg/60 p-3 dark:border-dark-line dark:bg-white/[0.03]"
            >
              <kpi.icon className={`h-4 w-4 ${kpi.tint}`} strokeWidth={2} />
              <p className="mt-2 font-mono text-lg font-semibold tabular text-ink dark:text-white sm:text-xl">
                {kpi.value}
              </p>
              <p className="text-xs text-ink-soft dark:text-slate-400">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Chart row */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5">
          <div className="rounded-xl border border-line p-3 dark:border-dark-line sm:col-span-3">
            <p className="text-xs font-medium text-ink-soft dark:text-slate-400">Revenue trend</p>
            <div className="mt-1 h-32">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueTrend} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2D5BFF" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#2D5BFF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 10, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      fontSize: 12,
                      borderRadius: 8,
                      border: "1px solid #E2E5EA",
                    }}
                    formatter={(v) => [`$${v.toLocaleString()}`, "Revenue"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#2D5BFF"
                    strokeWidth={2}
                    fill="url(#revFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-line p-3 dark:border-dark-line sm:col-span-2">
            <p className="text-xs font-medium text-ink-soft dark:text-slate-400">
              Conversion by source
            </p>
            <div className="mt-1 h-32">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conversionBySource} margin={{ top: 8, right: 4, left: -28, bottom: 0 }}>
                  <XAxis
                    dataKey="source"
                    tick={{ fontSize: 9, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E5EA" }}
                    formatter={(v) => [`${v}%`, "Conversion"]}
                  />
                  <Bar dataKey="value" fill="#00C2A8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI insight card */}
        <div className="mt-3 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary-soft p-3 dark:border-primary/30 dark:bg-primary/10">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
          <div>
            <p className="text-sm font-medium text-ink dark:text-white">{aiInsight.headline}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-ink-soft dark:text-slate-400">
              {aiInsight.body}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
