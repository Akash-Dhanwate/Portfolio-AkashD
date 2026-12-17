/**
 * The single-page portfolio composition, including the cinematic opening,
 * biography, selected work, and contact section.
 */
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import PortfolioTagline from "@/components/PortfolioTagline";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://codewithsky.site").replace(/\/$/, "");

/** Renders the portfolio homepage and its section navigation targets. */
export default function Home() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Akash Dhanwate Portfolio",
    url: siteUrl,
    inLanguage: "en",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
        }}
      />
      <a href="#main-content" className="portfolio-skip-link">Skip to content</a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <PortfolioTagline />
        <About />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
