export type Project = {
  repo: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  url: string;
  websiteUrl: string | null;
  /** Projects with a screenshot are shown large at the top. */
  image: string | null;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    "repo": "COS1-Project",
    "title": "Grocery Inventory Tracker",
    "description": "A C++ console app for tracking grocery quantities and expiration dates, with low-stock alerts, input validation, and SQLite storage that persists between sessions.",
    "tags": [
      "C++",
      "SQLite",
      "SQL"
    ],
    "category": "Console apps",
    "url": "https://github.com/ddenstar/COS1-Project",
    "websiteUrl": null,
    "image": "./projects/grocery-tracker.webp",
    "imageAlt": "Console menu and an inventory list with a low-stock alert for milk"
  },
  {
    "repo": "pytincture-dashboard",
    "title": "Data Operations Dashboard",
    "description": "A dashboard built entirely in Python for importing CSV files, checking them against data-quality rules, fixing flagged records, viewing trends, and exporting clean data.",
    "tags": [
      "Python",
      "Pytincture",
      "wapyt",
      "FastAPI"
    ],
    "category": "Full stack",
    "url": "https://github.com/ddenstar/pytincture-dashboard",
    "websiteUrl": null,
    "image": "./projects/dashboard.webp",
    "imageAlt": "Dashboard overview showing dataset totals, validation status and recent activity"
  },
  {
    "repo": "floral-haven",
    "title": "Floral Haven",
    "description": "An online store with an Express API, a SQLite database, JWT authentication, and file uploads behind a React storefront.",
    "tags": [
      "React",
      "Node.js",
      "Express",
      "SQLite"
    ],
    "category": "Full stack",
    "url": "https://github.com/ddenstar/floral-haven",
    "websiteUrl": "https://ddenstar.github.io/floral-haven/",
    "image": "./projects/floral-haven.webp",
    "imageAlt": "Floral Haven home page with a bouquet photo and shop buttons"
  },
  {
    "repo": "dennis-3d-portfolio",
    "title": "Interactive 3D Portfolio",
    "description": "An interactive developer portfolio built with React, TypeScript, and Three.js, featuring a responsive layout and a searchable project collection.",
    "tags": [
      "React",
      "TypeScript",
      "Three.js"
    ],
    "category": "Web experiences",
    "url": "https://github.com/ddenstar/dennis-3d-portfolio",
    "websiteUrl": "https://ddenstar.github.io/dennis-3d-portfolio/",
    "image": null,
    "imageAlt": ""
  },
  {
    "repo": "website",
    "title": "Flicxer Storefront",
    "description": "A clothing storefront interface with product displays, a cart page, and separate login and sign-up screens.",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "category": "Web experiences",
    "url": "https://github.com/ddenstar/website",
    "websiteUrl": "https://ddenstar.github.io/website/",
    "image": null,
    "imageAlt": ""
  },
  {
    "repo": "truth-or-dare",
    "title": "Truth or Dare",
    "description": "A browser game organized into family, party, and adult modes, with separate rules and play screens.",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "category": "Games & experiments",
    "url": "https://github.com/ddenstar/truth-or-dare",
    "websiteUrl": "https://ddenstar.github.io/truth-or-dare/",
    "image": null,
    "imageAlt": ""
  },
  {
    "repo": "Ai-animation-studio",
    "title": "AI Animation Studio",
    "description": "An AI animation studio project currently in development.",
    "tags": [
      "AI",
      "Animation",
      "In development"
    ],
    "category": "Games & experiments",
    "url": "https://github.com/ddenstar/Ai-animation-studio",
    "websiteUrl": null,
    "image": null,
    "imageAlt": ""
  },
  {
    "repo": "PP1-Inventory-Tracker-Portfolio",
    "title": "Inventory Tracker Showcase",
    "description": "A responsive student portfolio site for Project and Portfolio 1 at Full Sail University, presenting the Grocery Inventory Tracker with a screenshot and video demo.",
    "tags": [
      "HTML",
      "CSS",
      "GitHub Pages"
    ],
    "category": "Web experiences",
    "url": "https://github.com/ddenstar/PP1-Inventory-Tracker-Portfolio",
    "websiteUrl": "https://ddenstar.github.io/PP1-Inventory-Tracker-Portfolio/",
    "image": null,
    "imageAlt": ""
  }
];
