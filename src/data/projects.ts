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
  href?: string;
};

export const projects: Project[] = [
  {
    id: "01",
    number: "01",
    slug: "githubmetrics",
    title: "GitHubMetrics",
    category: "Developer analytics platform",
    description: "An analytics dashboard for reviewing GitHub activity across projects.",
    year: "2026",
    status: "Building",
    technologies: ["Next.js", "React", "FastAPI", "Python", "GitHub API"],
    visual: "metrics"
  },
  {
    id: "02",
    number: "02",
    slug: "resolvex",
    title: "ResolveX",
    category: "AI-powered problem resolution",
    description: "A support platform concept that explores how AI can help teams understand requests and decide what to do next.",
    year: "2026",
    status: "Building",
    technologies: ["Python", "FastAPI", "AI", "Next.js", "Docker"],
    visual: "agent"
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
    visual: "vision"
  },
  {
    id: "04",
    number: "04",
    slug: "smart-water-quality-monitor",
    title: "Smart Water Quality Monitor",
    category: "IoT + machine learning concept",
    description: "A monitoring concept that visualizes readings from water quality sensors.",
    year: "2025",
    status: "Completed",
    technologies: ["Python", "Machine Learning", "IoT", "Data Visualization"],
    visual: "water"
  },
  {
    id: "05",
    number: "05",
    slug: "ml-prediction-system",
    title: "ML Prediction System",
    category: "Machine-learning experiment",
    description: "An experiment in trying different input features and models for prediction.",
    year: "2025",
    status: "Completed",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    visual: "prediction"
  }
];
