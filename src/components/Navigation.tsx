const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  return (
    <nav className="portfolio-nav" aria-label="Main navigation">
      <div className="portfolio-shell portfolio-nav__row">
        <a className="portfolio-nav__mark" href="#home" aria-label="Home">AD.</a>
        <div className="portfolio-nav__links">
          {links.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </div>
      </div>
    </nav>
  );
}
