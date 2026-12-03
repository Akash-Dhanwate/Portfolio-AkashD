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
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: "Akash Suresh Dhanwate",
        url: siteUrl,
        image: `${siteUrl}/opengraph-image`,
        jobTitle: "Artificial Intelligence and Data Science Student",
        description:
          "An AI and Data Science student building software, exploring AI, and turning ideas into useful products.",
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        sameAs: [
          "https://github.com/akash-dhanwate",
          "https://linkedin.com/in/4kashdhanwate",
          "https://x.com/akash_dhanwate7",
          "https://www.instagram.com/akash_dhanwate1",
        ],
        knowsAbout: [
          "Artificial Intelligence",
          "Data Science",
          "Software Engineering",
          "Machine Learning",
        ],
      },
      {
        "@type": "WebSite",
        name: "Akash Dhanwate Portfolio",
        url: siteUrl,
        inLanguage: "en",
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#121212] selection:bg-white selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Navigation />
      <h1 className="sr-only">
        Akash Suresh Dhanwate — Artificial Intelligence and Data Science student
      </h1>
      <div id="home">
        <ScrollyCanvas />
      </div>
      <BigTextReveal />
      <div id="about">
        <About />
      </div>
      <TechSkillMarquee />
      <div id="work">
        <Projects />
      </div>
      <Footer />
    </main>
  );
}
