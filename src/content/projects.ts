export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  responsibilities: string[];
  testing: string[];
  tools: string[];
  challenge: string;
  approach: string;
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "brac-erp-microfinance",
    name: "BRAC ERP - Microfinance",
    category: "ERP",
    description:
      "Quality assurance for an enterprise Microfinance ERP platform, covering core financial and operational workflows, including savings, loan operations, transaction validation, and system integrations.",
    responsibilities: [
      "Functional and end-to-end workflow testing",
      "Savings and loan operations validation",
      "External system integration and API validation",
      "Database and financial transaction validation",
      "Integration and regression testing",
      "API test automation",
      "AI-assisted requirements analysis and test case preparation as part of the QA workflow",
    ],
    testing: [
      "Functional",
      "E2E",
      "Integration",
      "Regression",
      "API",
      "Database",
    ],
    tools: [
      "Java",
      "JavaScript",
      "Selenium",
      "Postman",
      "PostgreSQL",
      "Jira",
      "Zephyr",
      "Git",
    ],
    challenge:
      "Validating interconnected savings, loan, and financial transaction workflows alongside integrated external services while maintaining accuracy across UI, API, and database layers.",
    approach:
      "Combined functional, integration, and regression testing with API test automation, PostgreSQL transaction verification, and AI-assisted requirements analysis and test case preparation.",
    outcome:
      "Supported reliable release validation across core Microfinance ERP workflows and integrated services with structured test coverage and defect tracking.",
  },
  {
    slug: "brac-lms",
    name: "BRAC LMS - Learning Management System",
    category: "Web",
    description:
      "Quality assurance for an enterprise Learning Management System supporting employee training, learning activities, assessments, progress tracking, and performance monitoring.",
    responsibilities: [
      "CR/SRS analysis and test scenario design",
      "Functional and role-based testing",
      "Role-based and user-level training assignment validation",
      "Learning progress and scoring validation",
      "Performance metrics and leaderboard calculation validation",
      "Management dashboard and reporting validation",
      "API and database validation",
      "Test automation and regression testing",
      "AI-assisted test case generation, traceability, requirements/mockup analysis, and Playwright automation development as part of the QA workflow",
    ],
    testing: [
      "Functional",
      "Role-Based",
      "API",
      "Regression",
      "Database",
      "Automation",
    ],
    tools: [
      "JavaScript",
      "Selenium",
      "Playwright",
      "Postman",
      "PostgreSQL",
      "Jira",
      "Zephyr",
      "Git",
    ],
    challenge:
      "Ensuring accurate role-based and user-level training assignments, learning progress, scoring logic, and management reporting across varied user roles.",
    approach:
      "Paired CR/SRS and mockup analysis with role-based functional testing, API and PostgreSQL validation, Playwright and Selenium automation, and AI-assisted test case generation and traceability.",
    outcome:
      "Supported dependable validation of employee learning workflows, scoring logic, and management dashboards across release cycles.",
  },
];
