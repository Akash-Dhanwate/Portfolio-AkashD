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
          gap-3
          sm:gap-5
          md:gap-6
          px-4
          sm:px-6
          md:px-8
          py-2.5
          sm:py-3
          rounded-full
          bg-[#181818]/95
          border
          border-white/10
          shadow-2xl
          whitespace-nowrap
        "
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="
              text-[10px]
              sm:text-xs
              md:text-sm
              font-medium
              text-neutral-300
              hover:text-white
              transition-colors
              uppercase
              tracking-[0.12em]
              sm:tracking-[0.18em]
              md:tracking-widest
            "
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}
