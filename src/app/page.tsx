/**
 * The single-page portfolio composition, including the cinematic opening,
 * biography, selected work, and contact section.
 */
import Navigation from "@/components/Navigation";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import BigTextReveal from "@/components/BigTextReveal";
import About from "@/components/About";
import TechSkillMarquee from "@/components/TechSkillMarquee";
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
    <main className="min-h-screen bg-[#121212] selection:bg-white selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navigation />
      <h1 className="sr-only">
        Akash Suresh Dhanwate — Artificial Intelligence and Data Science student
      </h1>
      <section id="home">
        <ScrollyCanvas />
      </section>
      <BigTextReveal />
      <section id="about">
        <About />
      </section>
      <TechSkillMarquee />
      <section id="work">
        <Projects />
      </section>
      <Footer />
    </main>
  );
}
