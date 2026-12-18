export type Project = {
  slug: string;
  name: string;
  category: string;
  featured?: boolean;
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
    featured: true,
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
    featured: true,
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
  {
    slug: "qsmart-erp",
    name: "QSmart ERP",
    category: "ERP",
    description:
      "Quality assurance for ERP workflows spanning core business modules.",
    responsibilities: [
      "Plan and execute functional test scenarios",
      "Support regression and release validation",
    ],
    testing: ["Functional", "Regression", "Smoke", "UAT"],
    tools: ["Jira", "TestRail", "Postman", "SQL"],
    challenge:
      "Maintaining reliable coverage across connected ERP workflows while keeping test scenarios clear and traceable.",
    approach:
      "Used requirement-focused test design, targeted regression coverage, and collaborative issue reporting.",
    outcome:
      "Supported informed release validation through structured QA activities.",
  },
  {
    slug: "smart-lotto",
    name: "Smart Lotto",
    category: "Web",
    description: "QA coverage for a web-based application.",
    responsibilities: [
      "Perform functional and exploratory testing",
      "Validate APIs and report issues clearly",
    ],
    testing: ["Functional", "Regression", "API", "E2E"],
    tools: ["Jira", "Postman", "Swagger"],
    challenge:
      "Covering important user flows and edge cases without exposing proprietary business rules.",
    approach:
      "Created risk-aware scenarios and validated behavior across the application and APIs.",
    outcome: "Contributed actionable quality feedback to the delivery team.",
  },
  {
    slug: "oms",
    name: "OMS",
    category: "Web",
    description:
      "Quality assurance for operational web workflows and release readiness.",
    responsibilities: [
      "Execute test cases",
      "Coordinate regression and UAT support",
    ],
    testing: ["Functional", "Regression", "UAT"],
    tools: ["Jira", "TestRail", "Postman"],
    challenge:
      "Ensuring changing workflows receive focused validation ahead of release.",
    approach:
      "Applied requirement review, clear test cases, and regression checks for affected areas.",
    outcome:
      "Helped teams assess release readiness with documented testing evidence.",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
