# Project Data Maintenance Guide

This document explains how project data is structured in `app/assets/data/projects.json` and how to add, edit, or update projects (including adding real metrics/stats later).

## File Location
- **Data File:** `app/assets/data/projects.json`
- **TypeScript Types:** `app/composables/useProjectFilters.ts` (`PortfolioProject` interface)

## Schema Overview

Each project in `projects.json` is a JSON object with the following fields:

```json
{
  "slug": "unique-url-slug",
  "title": "Project Name",
  "tagline": "Short, punchy one-liner",
  "description": "Full description of what the project does and key features.",
  "link": "https://your-live-project-url.com",
  "type": "shipped", // "shipped" | "prototype" | "experiment"
  "category": "ai",   // "ai" | "b2b" | "tools"
  "stack": [
    "Nuxt",
    "Vue",
    "Tailwind",
    "TypeScript"
  ],
  "what": "Detailed explanation of what the app does.",
  "how": "Technical implementation details (APIs, OCR, LLMs, database, etc.).",
  "why": "Problem statement and why this solution was built.",
  "whoFor": "Target audience and key personas.",
  "image": "/images/projects/your-project.webp",
  
  // Optional Fields (leave empty or omit until you have real data)
  "users": "Active early users",       // Optional status badge on card
  "timeToBuild": "2 weeks",             // Optional build time badge on card
  "stats": [                            // Optional metrics grid (3 items max recommended)
    {
      "label": "Active Users",
      "value": "1,200+"
    },
    {
      "label": "Requests / Day",
      "value": "45k"
    },
    {
      "label": "Accuracy",
      "value": "98.5%"
    }
  ]
}
```

## Adding Real Metrics (`stats`) Later

When you have real numbers/analytics for a project, you can simply populate the `"stats"` array in `app/assets/data/projects.json`. 

Example snippet for `AllerNote`:

```json
"stats": [
  {
    "label": "Products Scanned",
    "value": "1,500+"
  },
  {
    "label": "Active Users",
    "value": "350"
  }
]
```

The UI automatically detects if `stats` has entries. If `stats` is empty (`[]`) or omitted, the UI will cleanly hide the stats section without leaving empty spaces or placeholder borders.

## Adding Project Screenshots
Place high-resolution WebP or PNG screenshots under `public/images/projects/`:
- Example: `public/images/projects/allernote.webp`
- Recommended aspect ratio: 16:9 or 16:10.
- If an image file does not exist, the component gracefully falls back to a custom gradient banner with the project name and domain.
