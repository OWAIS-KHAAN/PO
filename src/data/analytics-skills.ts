export type AnalyticsGroup = {
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  technologies: string[];
};

export const analyticsGroups: AnalyticsGroup[] = [
  {
    number: "01",
    title: "Python data analysis",
    eyebrow: "Prepare · Explore · Explain",
    description: "A Python-centered toolkit for preparing datasets and investigating patterns.",
    technologies: ["Python", "NumPy", "Pandas", "SciPy", "Jupyter Notebook"],
  },
  {
    number: "02",
    title: "SQL & database analysis",
    eyebrow: "Query · Join · Aggregate",
    description: "Relational data concepts for answering structured business questions.",
    technologies: ["SQL", "MySQL", "PostgreSQL", "SQL Server", "Database queries", "Joins", "Subqueries", "Aggregations", "GROUP BY", "Window functions", "Database design", "Data extraction"],
  },
  {
    number: "03",
    title: "NoSQL data management",
    eyebrow: "Document · Integrate · Deliver",
    description: "Document databases and JSON data as part of application workflows.",
    technologies: ["MongoDB", "Firebase Firestore", "Document databases", "JSON", "CRUD operations"],
  },
  {
    number: "04",
    title: "Data visualization",
    eyebrow: "Find the signal",
    description: "Charts and visual summaries for trends, comparisons, and distributions.",
    technologies: ["Matplotlib", "Seaborn", "Plotly", "Charts & reports"],
  },
  {
    number: "05",
    title: "Business intelligence",
    eyebrow: "Measure · Communicate",
    description: "Dashboard and reporting tools for presenting useful business metrics.",
    technologies: ["Power BI", "DAX", "Power Query", "Microsoft Excel", "KPI reporting"],
  },
  {
    number: "06",
    title: "Processing & statistics",
    eyebrow: "Clean · Model · Validate",
    description: "Data quality, exploratory analysis, and core statistical methods.",
    technologies: ["Data cleaning", "EDA", "Data wrangling", "Missing values", "Correlation", "Trend analysis", "Hypothesis testing"],
  },
];

export const analyticsMethods = [
  "Data preprocessing",
  "Data transformation",
  "Data manipulation",
  "Data mining",
  "Data aggregation",
  "Database queries",
  "Subqueries & GROUP BY",
  "Database design",
  "Descriptive statistics",
  "Basic probability",
  "Hypothesis testing",
  "Data extraction",
  "CSV & Excel processing",
  "Interactive dashboards",
  "Charts, reports & data reporting",
  "API data extraction",
  "Business dashboards",
  "Data-driven decision making",
];
