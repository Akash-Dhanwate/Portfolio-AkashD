import { socialLinks } from "@/data/social";

export default function Footer() {
  const profiles = socialLinks.filter((profile) => profile.href.startsWith("https://"));

  return (
    <footer id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="portfolio-section portfolio-contact">
      <div className="portfolio-shell grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16">
        <div>
          <p className="portfolio-kicker">Contact</p>
          <h2 id="contact-heading" className="portfolio-section-title">
            Let&apos;s talk.
          </h2>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-neutral-300 sm:text-lg">
            Have a project in mind? Connect with me on one of these platforms.
          </p>
        </div>
        {/* Preserve list semantics in Safari when Tailwind removes markers. */}
        {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
        <ul role="list" className="grid gap-3 sm:grid-cols-2">
          {profiles.map((profile) => (
            <li key={profile.label}>
              <a
                href={profile.href}
                className="portfolio-button portfolio-button--paper flex w-full justify-between"
              >
                {profile.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="border-t border-white/10 pt-5 text-sm text-neutral-300 md:col-span-2">© Akash Dhanwate</p>
      </div>
    </footer>
  );
}
