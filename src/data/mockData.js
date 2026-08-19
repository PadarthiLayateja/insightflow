// All figures below are illustrative sample data for product demonstration.
// InsightFlow makes no claims about real customers, revenue, or usage.

export const sampleKPIs = {
  revenue: 48240,
  growth: 18.4,
  conversion: 7.8,
  activeCustomers: 1284,
};

export const revenueTrend = [
  { month: "Feb", value: 31200 },
  { month: "Mar", value: 33800 },
  { month: "Apr", value: 32950 },
  { month: "May", value: 37100 },
  { month: "Jun", value: 39600 },
  { month: "Jul", value: 41850 },
  { month: "Aug", value: 48240 },
];

export const conversionBySource = [
  { source: "Returning", value: 8.1 },
  { source: "Organic", value: 6.4 },
  { source: "Referral", value: 5.2 },
  { source: "Paid", value: 4.6 },
];

export const aiInsight = {
  headline: "Revenue increased 18.4% this month",
  body: "This was primarily driven by higher conversion from returning visitors, whose conversion rate rose from 6.2% to 8.1% following the pricing page update on Aug 3.",
};

export const aiConversation = {
  question: "Why did revenue increase this month?",
  answer:
    "Revenue increased 18.4%. The largest contribution came from returning customers, whose conversion rate rose from 6.2% to 8.1%.",
};

export const features = [
  {
    title: "Clean data automatically",
    description:
      "Drop in a spreadsheet with missing values, mismatched types, or duplicate rows. InsightFlow finds and fixes the obvious issues before you see the data.",
    stat: "6 issue types caught by default",
  },
  {
    title: "Discover hidden trends",
    description:
      "Correlations, outliers, and seasonal patterns get surfaced automatically, ranked by how much they actually affect your key numbers.",
    stat: "Ranked by impact, not novelty",
  },
  {
    title: "Build dashboards instantly",
    description:
      "Every cleaned dataset becomes a dashboard with no configuration. Rearrange cards, swap chart types, or export as-is.",
    stat: "Zero-config on upload",
  },
  {
    title: "Ask your data with AI",
    description:
      "Type a question in plain language and get an answer grounded in your actual rows, not a generic summary.",
    stat: "Answers cite the source rows",
  },
];

export const steps = [
  {
    number: "01",
    title: "Upload",
    description: "Drop in your CSV or Excel file. No template or schema required.",
  },
  {
    number: "02",
    title: "Analyze",
    description: "InsightFlow cleans your data and identifies the patterns worth your attention.",
  },
  {
    number: "03",
    title: "Decide",
    description: "Explore the dashboard, ask follow-up questions, and turn insights into action.",
  },
];
