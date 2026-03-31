export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  impact?: string;
  featured?: boolean;
}

export const homeProjects: ProjectItem[] = [
  {
    title: "Redline Portfolio System",
    description:
      "A modular portfolio structure designed to stay fast, readable, and easy to maintain as content evolves.",
    tags: ["UI", "Design System", "Performance"],
    featured: true,
  },
  {
    title: "Focusboard",
    description: "A lightweight interface for weekly planning and execution.",
    tags: ["Front-end", "UX"],
  },
  {
    title: "Signal Notes",
    description: "A minimal reading and writing surface for short-form content.",
    tags: ["Content", "UI"],
  },
];

export const featuredProjects: ProjectItem[] = [
  {
    title: "Redline Portfolio System",
    description:
      "A minimal portfolio framework with reusable sections and strong visual consistency.",
    impact: "Faster updates and cleaner storytelling.",
    tags: ["UI", "Design System", "Performance"],
    featured: true,
  },
  {
    title: "Focusboard",
    description:
      "A clean planning interface that helps teams focus on weekly priorities without clutter.",
    impact: "Better weekly visibility and alignment.",
    tags: ["Front-end", "UX"],
    featured: true,
  },
];

export const moreProjects: ProjectItem[] = [
  {
    title: "Signal Notes",
    description: "Short-form reading and writing experience with minimal UI.",
    tags: ["Content", "UI"],
  },
  {
    title: "Pulse Landing",
    description: "Single-page conversion site with strong hierarchy and speed.",
    tags: ["Landing Page", "CRO"],
  },
  {
    title: "Atlas UI Kit",
    description: "A small reusable component set for fast interface building.",
    tags: ["Components", "System"],
  },
  {
    title: "Draftflow",
    description: "Workflow concept for turning rough notes into publishable ideas.",
    tags: ["Workflow", "Prototype"],
  },
];
