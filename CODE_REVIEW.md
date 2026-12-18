# Portfolio performance and code review

## Centered hero and section navigation

The current hero centers the name and calls to action over a forest-green background. An original SVG character in the center reacts to hover, touch, and keyboard presses. The hero motion control pauses its idle movement. Native anchor links scroll smoothly to the selected section, with a brief entrance effect on its content. Reduced-motion mode skips both effects. The previous portrait design is linked from the [rollback notes](docs/PORTFOLIO_BEFORE_BRUTALISM.md).

## Brutalist redesign

The homepage opens with a full-viewport yellow portrait section and puts selected work next. The colored project cards use native technology disclosures and CSS hover and focus effects. The purple skills section includes a looping CSS strip with a pause control and a static skills list for reduced-motion users. The build still reports 87.6 kB of first-load JavaScript.

The [before-redesign reference](docs/PORTFOLIO_BEFORE_BRUTALISM.md) records the preceding version.

## Performance and accessibility refresh

The [pre-refresh snapshot](docs/PORTFOLIO_BEFORE_REFRESH.md) describes the starting state and includes a restorable archive of the actual working tree. It captures the lightweight portrait hero added after commit `ad62056`.

| Finding | Change |
| --- | --- |
| Framer Motion animated headings, cards, and social icons throughout the page. Those sections had to hydrate, and essential content could start transparent. | Biography, project, and contact sections now render visibly on the server. The homepage uses native links, and the hero's short, reduced-motion-aware CSS intro is the only timed effect. The Framer Motion dependency was removed. |
| The skills strip duplicated its logo group and ran an animated track whenever visible. Reading or finding a specific skill on a narrow screen required waiting or pausing. | Skills now appear as named, static groups that wrap on narrow screens. |
| Project cards shared one 641,414-byte source PNG. Fixed heights and truncated categories made text and tags harder to read on small screens. | The five projects use panels that grow with their content, with visible categories, statuses, and wrapping technology tags. The shared placeholder is gone. Cards support a destination when the project data provides one. |
| The fixed navigation offered small targets, and keyboard users had to tab through it before reaching content. | Navigation targets are taller and the first Tab reveals a skip link. The page also uses main and footer landmarks, a readable heading hierarchy, and text labels for social links. |
| Outfit was preloaded even though the body used the system sans-serif stack. | The production page now requests one font family. Syne remains on headings, with the system font stack for body copy. |

The layout applies grouped content, clear hierarchy, spacious sections, and modular cards to this portfolio's red accent, dark surfaces, and portrait. [React homepage](https://react.dev/), [Framer homepage](https://www.framer.com/).

The production build reports **87.6 kB** of first-load JavaScript for the homepage, down from **148 kB** before the refresh (about **41% less**). Most of the remaining JavaScript is Next.js's shared runtime. The hero's 49 KiB portrait is the sole page image, and the page uses one downloaded font family. These measurements describe build output and network requests. They do not quantify RAM use or responsiveness on a physical low-spec device.

The clean dependency install, production build, TypeScript, and lint passed. Brave checks with 4× CPU throttling passed at 320, 390, 768, 900, and 1440 px with no horizontal page overflow. The keyboard skip link and section links worked. The main content was visible with JavaScript disabled. Axe reported no violations in the tested WCAG 2.x A and AA rules at 390 and 1440 px. Automated testing does not replace a real-device or screen-reader review.

## Previous portrait hero revision

The [hero](src/components/Hero.tsx) uses one original portrait, a 50,266-byte WebP, in a responsive layout. Its short zoom and light fade play once on entry using CSS and respect reduced motion. The frame sequence, sticky canvas, and scroll-linked tagline were removed. The review below documents the earlier sequence-based revision (`ad62056`).

The production build passed and reported 148 kB of first-load JavaScript for the homepage, down from 154 kB. In Brave, the hero requested one portrait, scrolling left its animation idle after the intro, and reduced-motion mode displayed the full headline at 320, 390, 768, and 900 px with JavaScript disabled.

## Historical review

The hero could display old artwork even when the next frame had already arrived. The previous code painted only on scroll updates, so a visitor who stopped scrolling while an image was downloading could keep seeing the old frame. An artificial two-second intro, overlapping image work, and expensive canvas rendering compounded the problem. Later sections have no comparable scroll-driven image workload, which explains why scrolling can feel much lighter after the hero.

## Findings and fixes

| Priority | Finding | Impact and change |
| --- | --- | --- |
| High | Hero frame delivery | The old cache tracked finished images only. Each scroll update could create more `Image` objects for the same pending URLs, even when the selected frame had stayed the same. The browser could coalesce requests, while the application still kept duplicate callbacks and image objects. A single queue now limits in-flight work to three images and warms a small window in the scroll direction. |
| High | Frozen frames and fast jumps | The old load callbacks populated the cache without painting. Late responses could also evict useful frames. The new code schedules a paint on image decode, uses the newest scroll position, and keeps the last visible frame until a ready frame moves it closer to the target. Large jumps abandon obsolete pending images. |
| High | First view | The previous timer covered the page for about two seconds regardless of readiness. A failed first-frame request also replaced the hero with a long error section. The first frame now ships in the HTML as a prioritized image. If canvas initialization fails, the page shows that image in a one-screen hero. |
| High | Canvas rendering cost | Desktop redraws used the full device pixel ratio and high-quality resampling. At 1440 × 900 with a 2× pixel ratio, that was 5.18 million backing pixels. The new cap is 1.5 million pixels, about 71% fewer in that example. Mobile caps the pixel ratio at 1 and draws the artwork once per frame. The old mobile path drew a blurred background plus a second image. |
| High | [Scrolling and offscreen work](src/app/layout.tsx) | Lenis intercepted wheel input and smoothed it through JavaScript. Native scrolling now powers the same scroll position, and the hero releases cached references and its backing surface when it leaves the viewport. The fixed navigation uses a translucent fill so it avoids re-blurring the moving canvas underneath it. |
| Medium | [Reduced motion](src/app/globals.css) | The old static mode still reserved five screens of sticky hero space. It now uses one screen with the poster and skips sequence downloads. Project and contact reveals respect the motion preference. |
| Medium | [Skills marquee](src/components/TechSkillMarquee.tsx) | The track animated even offscreen and exposed only a hover pause. It now runs in view, has a keyboard- and touch-operable pause control, and wraps all skills into a static grid in reduced-motion mode. |
| Medium | [Project cards](src/components/Projects.tsx) | Backdrop blur was applied to every card and many individual tags. Darker fills keep the layered look with cheaper rendering. Responsive image sizes now reflect the card widths more closely, and the shared background is marked decorative. |
| Medium | [Fonts](src/app/layout.tsx) | Syne requested four separate weights. The variable font now supplies the range while retaining the existing font family. The production build still fetches Syne and Outfit from Google Fonts. |

## Measured asset cost

- The sequence contains **105 WebP files at 1280 × 720**, totaling **5,790,430 bytes (5.52 MiB)**. A visitor who steps through the entire animation on a cold connection can still use roughly that much image data. Rapid jumps can skip frames.
- Frame zero is **58,294 bytes (57 KiB)**. At the top of the hero with motion enabled, the seven warm-up frames bring the normal initial sequence window to **400,118 bytes (391 KiB)** before HTTP headers. The first frame can render while the rest load. Reduced-motion mode requests only frame zero.
- A 1280 × 720 frame is about **3.52 MiB** as uncompressed RGBA. The application keeps at most ten nearby decoded frames plus one displayed frame outside that window. Browsers also manage their own image caches, so process memory can differ from this estimate.

## Remaining issues

1. **Animation bandwidth.** The full sequence is still the largest asset cost. If the mobile trace shows that downloads are what hold back the animation, test a smaller mobile sequence or a lower-resolution rendition. Compare image detail and reverse-scroll response against the current sequence. A video is an option if it seeks smoothly on the target devices in both directions.
2. **Shared project artwork and missing destinations.** Every entry in [the project data](src/data/projects.ts) uses the same decorative PNG. Identical optimized URLs can be shared by the browser, so this is mainly a clarity issue. The project catalog has an optional `href` field, but none of the current entries supply a destination and the cards have no link. Real screenshots and verified project URLs need to come from the portfolio owner.
3. **Text and small screens.** Several labels in [Projects](src/components/Projects.tsx) and [Footer](src/components/Footer.tsx) still use very low-opacity white or small fonts. Cards have fixed heights and truncate project categories. Test text contrast, 320 px layouts, and 200% zoom before relying on this layout for longer project descriptions.
4. **Core content depends on client-side reveals.** The tagline and parts of the biography, projects, and contact section start transparent. If JavaScript fails before hydration, that content can stay hidden. Render essential headings and links visibly in server HTML, then apply the entrance animations after JavaScript initializes.
5. **Unused data and inconsistent paths.** [Portfolio data](src/data/portfolio.ts) includes unused route-style navigation and a placeholder email. The working [navigation](src/components/Navigation.tsx) uses homepage anchors, while the [footer](src/components/Footer.tsx) defines its own social URLs. Keep one source for published contact and navigation data before adding routes or an email action.
6. **Production configuration.** [Next.js config](next.config.mjs) allows remote images from any HTTPS hostname, and the current page uses local images. Remove the wildcard or restrict it to hosts the portfolio uses. The default site URL in [the layout](src/app/layout.tsx), [robots](src/app/robots.ts), and [sitemap](src/app/sitemap.ts) points to the apex host, which currently redirects to `www`. Set the deployed `NEXT_PUBLIC_SITE_URL` to the final host and confirm that canonical and sitemap URLs match it. The sitemap's generated modification date changes on builds even when the content stays the same.
7. **Documentation drift.** The [README](README.md) names a different font and points to `app/page.tsx` instead of `src/app/page.tsx`. Document the actual production build and the Google Fonts requirement.

## Local verification

- The production build, TypeScript check, and lint passed.
- In Brave at 1440 × 900 and 2× pixel density, with 4× CPU throttling and a 250 ms delay on each sequence frame after the poster, the exact requested frame appeared after scrolling stopped. A reverse jump settled on the correct frame. Chromium requested frames 0–7 at startup and ran at most three warm-up requests concurrently. The canvas used 1,499,432 backing pixels.
- At 390 × 844 with 3× pixel density, reduced-motion mode used one screen and requested only the poster. With motion enabled, the canvas used a 390-pixel backing width and continued rendering when the requested frame was blocked. Home, Work, and Contact navigation and the marquee pause control were also exercised in the desktop test.

## Verify on the hosted site

Load the deployed portfolio with browser cache disabled. In the first second, begin scrolling, stop mid-hero, and wait for the artwork to catch up without another gesture. Then scroll rapidly forward and backward, click Work, and return Home. In the Network panel, check that sequence requests stay near the current scroll position and stop below the hero. Repeat with reduced motion enabled and confirm that frame zero is the only sequence request.

Record the same interaction in Safari and Chrome on the Mac, and in Chrome on a lower-end Android phone. Also record a cold run under CPU and network throttling. Compare first paint, the number of long main-thread tasks, and frame timing while scrolling the hero. The asset sizes and canvas limits in this report describe the code. Device measurements are needed to quantify the improvement in perceived smoothness.
