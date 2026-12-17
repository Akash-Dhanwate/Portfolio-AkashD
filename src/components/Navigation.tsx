/**
 * The fixed top navigation links to the main sections of the one-page site.
 */
const NAV_ITEMS = ["Home", "Work", "About", "Contact"];

/** Renders the compact, centered navigation for home, work, about, and contact. */
export default function Navigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="
        fixed
        top-4
        sm:top-6
        left-1/2
        -translate-x-1/2
        z-50
        max-w-[calc(100vw-24px)]
      "
    >
      <div
        className="
          flex
          items-center
          justify-center
          gap-1
          px-2
          sm:px-3
          rounded-full
          bg-[#181818]/95
          border
          border-white/10
          whitespace-nowrap
        "
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="
              inline-flex
              min-h-11
              items-center
              rounded-full
              px-2
              sm:px-3
              text-xs
              md:text-sm
              font-medium
              text-neutral-300
              hover:text-white
              transition-colors
              uppercase
              tracking-wide
            "
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}
