/**
 * Single source of truth for every word on the site.
 * Edit this file to update content — components only handle layout.
 * Facts here are drawn from Ziyang's six résumé versions (Nov 2026) and his
 * personal brief. Do not add metrics, links or tools that aren't verified.
 */

export type Link = { label: string; href: string };

export const profile = {
  name: "Ziyang Zhang",
  role: "Data · Analytics · Applied AI",
  affiliation: "Columbia University, B.A. Data Science — expected May 2028",
  location: "New York City",
  /** Path under /public, e.g. "/portrait.jpg". Leave null to show the monogram. */
  photo: "/portrait.jpg" as string | null,
  headline: "I build data pipelines in Python and SQL, and turn messy data into analysis and dashboards that teams can use.",
  keywords: ["Python", "SQL", "ETL", "pandas", "Tableau", "Excel", "Supabase"],
  intro:
    "I’m a Data Science student at Columbia who works across the data lifecycle: building Python and SQL pipelines, analyzing sales, demand, and economic data, and applying machine learning. I built a nationwide housing-affordability index from Census data, standardize multi-year KPI reporting at Columbia Global, supported demand forecasting for a product launch at Makera, and co-built a 2nd-place AI transit-safety platform.",
  seeking: "Seeking Summer 2027 internships in data science & AI, data engineering, and business & financial analytics.",
  email: "zz3590@columbia.edu",
  links: {
    resume: "/Ziyang_Zhang_Resume.pdf",
    linkedin: "https://www.linkedin.com/in/ziyangzhang-columbia",
    /** Add your GitHub profile URL to show the link; null hides it. */
    github: null as string | null,
  },
};

export const stats = [
  { value: "50", label: "U.S. states of Census ACS data pulled through Python API pipelines" },
  { value: "25%", label: "fewer cross-team coordination hours across the U.S., China, and South Africa" },
  { value: "147", label: "customer survey responses analyzed to inform product decisions" },
  { value: "2nd", label: "place, Data Science track — CUNY AI Innovation Hackathon" },
];

export type PipelineStep = { label: string; detail: string; tool: string };

export type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  context: string;
  scope: "Individual work" | "Team project";
  summary: string;
  problem: string;
  pipeline?: PipelineStep[];
  contributions: string[];
  teamResults?: string[];
  notes: string[];
  stack: string[];
  links: Link[];
};

export const projects: Project[] = [
  {
    id: "housing-index",
    index: "01",
    title: "Nationwide Housing Affordability Index",
    subtitle: "Census API extraction → SQL transformation → Supabase",
    context: "Evergreen Investment · Data Analyst Intern · Jul–Aug 2026",
    scope: "Individual work",
    summary:
      "A data pipeline that pulls U.S. Census income data for all 50 states, combines it with city-level utility costs, and produces a standardized affordability score for each metro area — stored as queryable records for analysis and a web application.",
    problem:
      "Comparing housing affordability across U.S. metros means reconciling data that lives in different places and at different geographic levels: income from the Census American Community Survey, and cost inputs such as utilities at the city level. Without a consistent structure, every comparison is a one-off spreadsheet.",
    pipeline: [
      { label: "Extract", detail: "Python scripts call the Census API to pull ACS data across all 50 states.", tool: "Python · Census API" },
      { label: "Clean & aggregate", detail: "SQL cleans, aggregates, and structures the data at the metro level.", tool: "SQL" },
      { label: "Integrate", detail: "Census income data is joined with city-level utility cost inputs.", tool: "SQL" },
      { label: "Score", detail: "Affordability metrics are calculated and standardized into index scores per metro.", tool: "Python · SQL" },
      { label: "Store", detail: "Processed metro-level records are structured and stored as queryable tables.", tool: "Supabase" },
      { label: "Serve", detail: "Records feed downstream analysis and integration with a web application.", tool: "Analysis · Web app" },
    ],
    contributions: [
      "Built the Python Census API pipelines that extract ACS data across 50 states.",
      "Wrote the SQL that cleans, aggregates, and structures metro-level datasets.",
      "Integrated Census income data with city-level utility costs and calculated standardized affordability index scores.",
      "Structured and stored the processed records in Supabase for downstream analysis and web-app integration.",
    ],
    notes: [
      "Storing results as Supabase records rather than spreadsheet exports means the same data serves both analysis and an application.",
      "Scope: the index combines income with utility costs. It is a consistent benchmarking foundation, not a complete cost-of-living model.",
    ],
    stack: ["Python", "Census API", "SQL", "Supabase"],
    links: [],
  },
  {
    id: "trakkr",
    index: "02",
    title: "Trakkr NYC",
    subtitle: "AI-powered subway safety and accessibility prediction",
    context: "CUNY AI Innovation Hackathon · 2nd Place, Data Science track · April 2026",
    scope: "Team project",
    summary:
      "A public web platform that helps New York subway riders — especially those who depend on elevators — anticipate safety and accessibility risks before they travel.",
    problem:
      "For riders who rely on elevators and escalators, an out-of-service unit can make a trip impossible, and station safety information is scattered. Trakkr brings public transit data, predictive models, and live service alerts into one place.",
    contributions: [
      "Co-built the platform as part of the hackathon team.",
      "Contributed to the predictive risk-assessment work using classification models to identify high-risk stations and infrastructure.",
    ],
    teamResults: [
      "Coverage of 371 NYC subway stations.",
      "30-day failure forecasts for 689 elevator and escalator units across 180 stations.",
      "Classification models reaching ~93% recall on crime hotspots and ~96% on elevator failures.",
      "Live MTA service alerts, a public deployment on a custom domain, sub-second response times, and zero user data collection.",
    ],
    notes: [
      "Results are reported as recall: for a rider planning an accessible trip, a missed failure costs more than a false alarm.",
    ],
    stack: ["Classification models", "Public transit data", "Live MTA alerts", "Web deployment"],
    links: [],
  },
];

export type Role = {
  title: string;
  org: string;
  dates: string;
  location: string;
  summary: string;
  points: string[];
  note?: string;
};

export const experience: Role[] = [
  {
    title: "Data Analyst Intern",
    org: "Columbia Global",
    dates: "Oct 2026 – Present",
    location: "New York, NY",
    summary: "Monitoring, Evaluation & Learning (MEL) — standardizing multi-year reporting data.",
    points: [
      "Analyze multi-year monitoring datasets across Columbia Global Centers to evaluate data quality, identify reporting inconsistencies, and standardize performance indicators.",
      "Build Python-based ETL workflows to extract, clean, transform, and consolidate multi-year monitoring data into structured outputs for reporting.",
      "Work with MEL stakeholders to define KPIs and standardized reporting templates, using the Paris Global Center as a pilot for a framework intended for other centers.",
      "Assess Excel-based collection workflows for missing values and inconsistent formats, and set consistent rules for handling incomplete data.",
    ],
    note: "Institutional data is confidential; this work is described at the level of method.",
  },
  {
    title: "Data Analyst Intern",
    org: "Evergreen Investment",
    dates: "Jul 2026 – Aug 2026",
    location: "New York, NY",
    summary: "Built the data pipeline behind a nationwide housing affordability index.",
    points: [
      "Built Python Census API pipelines to extract ACS data across 50 U.S. states, using SQL to clean, aggregate, and structure metro-level datasets.",
      "Integrated Census income data with city-level utility costs to generate standardized affordability index scores across U.S. metro areas.",
      "Stored processed records in Supabase as queryable data for downstream analysis and web application integration.",
    ],
  },
  {
    title: "Business & Technical Counselor",
    org: "Makera",
    dates: "Dec 2024 – Oct 2026",
    location: "New York, NY",
    summary: "Desktop CNC manufacturing company — data, customers, and cross-border operations.",
    points: [
      "Prepared U.S., European, and Asian sales datasets for AI-assisted Tableau dashboards used for Z1 launch and inventory planning.",
      "Queried, cleaned, and analyzed multi-country sales data with SQL and Excel to identify promotional-cycle patterns and forecast demand.",
      "Synthesized 147 customer survey responses alongside sales and support data to surface user pain points and inform product improvements.",
      "Coordinated teams across the U.S., China, and South Africa, reducing cross-team coordination hours by 25%.",
      "Contributed to a packaging redesign that reduced shipping damage by 45%.",
    ],
  },
];

export const capabilities = {
  demonstrated: [
    { area: "Data engineering", items: ["Python ETL workflows", "REST API extraction (Census API)", "Data cleaning & transformation", "Data validation & quality checks", "Supabase"], evidence: "Evergreen · Columbia Global" },
    { area: "Querying & analysis", items: ["SQL", "pandas", "Excel", "Exploratory data analysis", "KPI definition"], evidence: "Makera · Columbia Global · Evergreen" },
    { area: "Machine learning & AI", items: ["Classification models", "Model evaluation (recall)", "Predictive & statistical modeling", "AI-assisted development (Claude Code)"], evidence: "Trakkr (team) · coursework · this site" },
    { area: "Business & financial analysis", items: ["Demand forecasting", "KPI reporting", "Economic benchmarking", "Customer insights", "Tableau data preparation"], evidence: "Makera · Columbia Global · Evergreen" },
    { area: "Collaboration", items: ["Cross-functional coordination (U.S., China, South Africa)", "Stakeholder requirements gathering"], evidence: "Makera · Columbia Global" },
    { area: "Tools", items: ["Git & GitHub", "Jupyter", "VS Code", "Claude Code"], evidence: "Daily use" },
  ],
  familiar: ["R", "C++", "MATLAB", "BigQuery", "RStudio", "Microsoft 365"],
  learning: [
    "Probability theory & statistical inference (completed Fall 2026)",
    "Object-oriented Python, recursion, file handling (completed Fall 2026)",
    "Next up: databases, data structures, machine learning",
  ],
};

export const education = [
  {
    school: "Columbia University",
    degree: "Bachelor of Arts, Data Science",
    detail: "Expected May 2028 · New York, NY",
    notes: ["Coursework: Probability Theory, Python programming"],
  },
  {
    school: "Borough of Manhattan Community College",
    degree: "Associate degree, Data Science",
    detail: "GPA 4.0 / 4.0",
    notes: ["Phi Theta Kappa Honor Society", "President’s Scholarship", "Dean’s List"],
  },
  {
    school: "University of Melbourne",
    degree: "Data Science coursework",
    detail: "Melbourne, Australia",
    notes: [],
  },
];

export const leadership = [
  {
    title: "Best IMPACT Mentor",
    detail: "Recognized for mentoring through the IMPACT program; two of my mentees were later admitted to Columbia University.",
  },
  {
    title: "Supplemental Instruction Leader & Math Teaching Assistant",
    detail: "Led sessions helping students work through mathematical concepts and build problem-solving habits.",
  },
];

export const about = [
  "My path into data has run through three schools on two continents — the University of Melbourne, then Borough of Manhattan Community College, and now Columbia. Along the way I’ve spent a lot of my time explaining math, not just doing it — as a Supplemental Instruction Leader and teaching assistant, and as an IMPACT mentor.",
  "Before data, I trained in traditional Chinese painting and hold a Level 9 certificate. I still approach work the way that training taught me — structure first, then detail, and nothing on the page without a reason. In data, that means caring about definitions, missing values, and where a number came from before caring about the chart.",
  "Two years at Makera taught me that a technical answer only matters if it solves a real customer or business problem. I follow markets, company financials, and the economics of technology for the same reason.",
  "I use AI as a working tool, not a talking point: one model to implement, another to review independently, and my own judgment to verify. This site was built that way.",
];
