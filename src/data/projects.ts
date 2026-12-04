/** Project descriptions and visual categories for the portfolio project catalog. */
export type Project = {
  id: string;
  number: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  year: string;
  status: "Building" | "Live" | "Completed";
  technologies: string[];
  visual: "metrics" | "agent" | "vision" | "water" | "prediction";
  image?: string;
  href?: string;
};

export const projects: Project[] = [
  {
    id: "01",
    number: "01",
    slug: "githubmetrics",
    title: "GitHubMetrics",
    category: "Developer analytics platform",
    description: "A focused view of GitHub activity, projects, and the signals behind consistent building.",
    year: "2026",
    status: "Building",
    technologies: ["Next.js", "React", "FastAPI", "Python", "GitHub API"],
    visual: "metrics",
    image: "/images/image.png"
  },
  {
    id: "02",
    number: "02",
    slug: "resolvex",
    title: "ResolveX",
    category: "AI-powered problem resolution",
    description: "An AI-assisted platform concept for turning support friction into clearer, faster resolutions.",
    year: "2026",
    status: "Building",
    technologies: ["Python", "FastAPI", "AI", "Next.js", "Docker"],
    visual: "agent",
    image: "/images/image.png"
  },
  {
    id: "03",
    number: "03",
    slug: "ai-carousel-extractor",
    title: "AI Carousel Extractor",
    category: "Image intelligence tool",
    description: "A tool for extracting text and useful information from image-based social media carousels.",
    year: "2026",
    status: "Building",
    technologies: ["Python", "OCR", "Computer Vision", "LLMs"],
    visual: "vision",
    image: "/images/image.png"
  },
  {
    id: "04",
    number: "04",
    slug: "smart-water-quality-monitor",
    title: "Smart Water Quality Monitor",
    category: "IoT + machine learning concept",
    description: "A monitoring concept that brings sensor signals and data visualization into one readable system.",
    year: "2025",
    status: "Completed",
    technologies: ["Python", "Machine Learning", "IoT", "Data Visualization"],
    visual: "water",
    image: "/images/image.png"
  },
  {
    id: "05",
    number: "05",
    slug: "ml-prediction-system",
    title: "ML Prediction System",
    category: "Machine-learning experiment",
    description: "A practical experimentation space for testing features, models, and prediction workflows.",
    year: "2025",
    status: "Completed",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    visual: "prediction",
    image: "/images/image.png"
  }
];
