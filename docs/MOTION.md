# Portfolio motion

## Baseline and rollback

The clean starting checkout on `test-code` was `85e3816800bd0f7ad110ac215db31bdd2bb91287`. It featured the centered cream headline, interactive character, three engineering illustrations, project disclosures, biography, skills strip, and social footer. All five destinations were on the same page. CSS handled anchor smoothing and entry effects.

To inspect the earlier version separately, run `git worktree add --detach ../portfolio-before-motion 85e3816800bd0f7ad110ac215db31bdd2bb91287`. Save subsequent local work before reverting the motion commit.

## Reference study

I inspected [Zuppo’s home page](https://zuppo.webflow.io/) and [About page](https://zuppo.webflow.io/about-us) in Brave at 1360 × 850 and tested the menu at 390 × 844. I used Playwright with a Chrome DevTools Protocol session, observed the running GSAP tweens, sampled computed styles and element positions, and timed the navigation request. Durations below are tween settings where available. Sample times include browser scheduling and automation overhead. Load times depend on the connection. The portfolio uses its own components, fonts, illustrations and animation code.

| Observed on the reference | Adaptation in this portfolio |
| --- | --- |
| The first logo started at 1,621 ms in the observed load. It ran for 550 ms with `power3.inOut`. The intro layer began 100 ms later and ran for 750 ms with the same ease. The badge began at 3,254 ms. | The AD. mark and role enter on first paint. The server already sends the hero, so the reader can interact immediately. |
| Relative to the badge, the heading started at +100 ms, supporting items at +200 ms and a cursor at +300 ms. The heading took 1,065 ms overall with 600 ms per character and a 15 ms stagger. Support took 600 ms and the cursor took 500 ms, all with `power1.out`. | The 13 letters take 780 ms with that cadence. The first letter starts at 100 ms and the last at 280 ms. The illustration starts at 200 ms and the final action finishes at 1,025 ms. The standard pointer stays available. |
| The About request started within 52 ms of issuing the automated click. On that document the badge started at 412 ms, the heading at 491 ms and the image and cursor at 691 ms. The heading took 1,170 ms. | The site has one route. A section link starts moving immediately. The destination’s existing background comes into view during travel and the entry timeline starts before landing. There is no artificial hold or transition overlay. |
| Secondary headings took 500 ms per character, 20 ms apart. One took 940 ms overall. Avatar imagery, project image wrappers and details entered over 600 ms with `power1.out`. | Section titles use that character cadence and an additional masked line lift. The existing SVG stage and project cards carry the imagery. |
| Intro words brightened from 0.4 to 1 with a one-second scrub. The first word measured 0.4576 at scroll Y 720 and 1 at Y 1,000. | The biography starts at 0.77 for readability, with 400 ms of smoothing. A small 12 px drift on the engineering illustrations is an original addition. |
| Navigation rolled over in 300 ms with `power1.inOut`. CTA lettering ran for 410 ms with `sine.inOut`, arrows for 250 ms with `power1.inOut`. | The label roll and arrow use the same durations. Short buttons retain stable labels and give immediate press feedback. |
| The mobile panel tween took 400 ms and its icon took 300 ms with `power1.inOut`. The sampled panel reached 580 px by 414 ms and returned to zero by 413 ms. | A clipped, content-sized gold panel uses those durations. The four links fit a shorter panel. |
| Floating elements alternated over 2 s and 1.8 s with `sine.inOut`. Two linear strips looped over 60 s and 70 s. | The character and props drift independently over 2 s and 2.4 s. The single skills strip takes 60 s. |

### Scroll comparison

With one 700 px wheel input, the first implementation reached 471 px by 121 ms. Reducing the Lenis interpolation value from 0.14 to 0.105 brought the middle of the motion closer to the measured reference.

| Wheel travel | First sample | ~121 ms | ~242 ms | ~482 ms | ~1,212 ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| Reference, pixels | 66 | 385 | 559 | 665 | 700 |
| Portfolio, pixels | 70 | 398 | 555 | 667 | 700 |

## Code map and tuning

Paths below are relative to `src/`. The shared JavaScript values in [settings.ts](../src/motion/settings.ts) use seconds and GSAP ease names. The first-paint and interaction values in [motion.css](../src/motion/motion.css) use CSS times and timing functions. CSS `--motion-out` and `--motion-in-out` approximate quadratic easing. Keep the CSS `--entry` and `--glyph-step` in sync with `enter.duration` and `hero.stagger` when changing the home replay.

### Navigation and scroll

- [MotionController.tsx](../src/motion/MotionController.tsx) mounts once from `app/page.tsx`. After hydration it loads the motion module for visitors who allow movement, then waits for fonts before measuring text. A generation check prevents an obsolete import from starting after unmount, a preference change or a new pathname.
- [navigation.ts](../src/motion/navigation.ts) handles plain local anchor clicks. Downloads, modified clicks, the skip link and external destinations keep their normal browser behavior. The GSAP exit moves the current shell 10 px against the direction of travel and fades to 0.76 over 180 ms. Navigation links rise 4 px from 0.6 opacity in 300 ms with 35 ms spacing. Tune `exit`, `navigation` and the shared `ease`.
- Lenis moves to the new section using `scroll.ease` and a travel time of 380 ms plus 100 ms per viewport, capped at 780 ms. Change `scroll.minDuration` and `scroll.maxDuration` to adjust this range. The CSS root scroll padding in `app/globals.css` reserves the fixed header. Home clamps to zero. At `navigation.entryProgress` (58% of travel time), GSAP starts the next reveal. Completion handles same-position jumps, restores the old shell and focuses the destination without a second scroll.
- Each distinct hash gets a history entry. Back and Forward let the browser restore its stored position first, then synchronize Lenis and focus and replay the visible destination. A wheel, touch, pointer or scroll key can interrupt travel. A new link supersedes an older jump. This handles the five in-document destinations. External sites and full Next.js route changes retain their normal navigation.
- [runtime.ts](../src/motion/runtime.ts) uses Lenis for fine-pointer wheels and leaves touch scrolling native. `scroll.wheelLerp` controls wheel response. A higher value catches up faster. Lenis drives its own animation frames and ScrollTrigger follows the real document scroll. Disclosure toggles refresh dimensions. The hero prop layer moves up by `scroll.parallax` pixels linearly between the hero’s top and bottom crossing the viewport top. This keeps text and the character stable.
- ScrollTrigger starts each section when the shell reaches `scroll.start` (88% of the viewport). Manual scroll reveals each group once. A link deliberately replays the destination. Card batches use a 60 ms collection interval and 75 ms stagger, controlled by `scroll.batchInterval` and `enter.stagger`. During navigation, only cards in the landing viewport enter with the heading. The nested article remains free to respond to hover.
- The biography uses SplitText word spans with native paragraph semantics. A linear ScrollTrigger tween increases opacity from `scroll.textOpacity` to 1, with `scroll.wordStagger` of 50 ms mapped onto scroll progress. Tune the range with `scroll.textStart` and `scroll.textEnd`, and smoothing with `scroll.scrub`.

### Text and imagery

- [Hero.tsx](../src/components/Hero.tsx) renders both name lines on the server. One accessible heading provides the full name. The decorative letters rise from 85% below their normal position with CSS `hero-lettering` inside clipped lines. Hover holds the font cycle. Only the letter under the pointer turns gold, grows to 115% and tilts 7 degrees. Its hit area stays fixed so the pointer can move cleanly between letters.
- The CSS `type-cycle` animation swaps Fira Sans Condensed, Bungee and Alfa Slab One every three seconds. The swap travels from the first A to the final E at `--type-step` intervals of 70 ms. Each letter reserves its original width using an invisible copy in the base font. Only the visible span changes faces. Change `--type-cycle` for the full rotation time. When replacing a font, compare both rows at 320 px and at desktop width. Fontsource supplies the additional Latin faces locally.
- At the bottom of the hero, four questions from `techLines` in [portfolio.ts](../src/data/portfolio.ts) share one grid cell. CSS `readout` rotates them in Doto 900. `--message-time` controls the time per question. The four slots occupy one quarter of the timeline each. Screen readers get the complete text once.
- CSS `dot-drift` translates a repeating dot field by one 24 px tile every nine seconds. The pause button freezes the texture, type rotation, questions and floating illustrations. Offscreen heroes also pause. Reduced motion shows the first font and first question.
- The centered navigation uses a translucent blurred surface with an opaque fallback. The root scroll padding includes its top inset. The skills ticker sits at the bottom of its section and Contact sizes to its content with a 24 px minimum bottom inset. See [globals.css](../src/app/globals.css) for layout and color settings and [the prior version](PORTFOLIO_BEFORE_TYPE_REFRESH.md) for the rollback reference.
- CSS `introduction` raises the mark, role, summary and buttons by 1 rem. `assemble` brings the existing illustration from 92% scale. Adjust their delays on `.hero-tech-stage`, `.hero-summary` and `.hero-actions a`. These run independently of the animation bundle.
- [reveal.ts](../src/motion/reveal.ts) builds each GSAP timeline. The kicker starts at zero. At `headline.start` SplitText raises masked lines by 65% and individual characters by 25% while brightening them from 0.2 opacity. Change `headline.duration`, `lineDelay` and `stagger` for the 500 ms duration, 85 ms line spacing and 20 ms character spacing. SplitText supplies a single accessible heading label during the animation and restores the original markup afterward. The slightly wider title tracking in `globals.css` gives neighboring letters more space.
- The shared `rise()` preset moves supporting content up 22 px from 0.32 opacity. Support begins at `enter.start` (200 ms) with `enter.duration` and `enter.stagger`. Home reuses its server-rendered letters on return. The character, summary and actions follow in document order. Change `motion.ease` to retune these entrances together.

### Interaction details

The following effects live in `motion/motion.css`. Each can be reused with the matching component and adjusted in its named rule or keyframe.

| Component | Trigger, sequence and controls | Design reason |
| --- | --- | --- |
| `Navigation.tsx` | `.link-window` rolls one line up on hover or keyboard focus over `--roll`. A matching text shadow supplies the second line. | Keeps one accessible copy of the label. |
| `Navigation.tsx` mobile | Below 37 rem the Menu button toggles `data-open`. The panel clips over `--menu` and both bars rotate over `--roll`. Escape returns focus to the button. Outside interaction, link selection and history changes close it. | Avoids animating layout height. With scripts disabled, the inline links remain available. |
| Buttons and project links | `arrow-flight` fades the arrow diagonally out and in over 250 ms. `--press` controls the 160 ms scale and color feedback for buttons, pause labels, summary and menu. | Keeps hit areas and surrounding layout steady. |
| `HeroCharacter.tsx` and `HeroTechProps.tsx` | `hero-character-float` and `hero-tech-float` alternate with offset phases. The head tilts over 220 ms. The existing pointer and tap handlers select expressions. Pointer departure resets after 1,150 ms in the component. | Separate layers allow independent drift, expression and scroll motion. |
| Engineering illustration | Hover or focus on the character triggers `trace` on the editor, then the circuit 100 ms later. Each path draws over 550 ms using normalized SVG path lengths. The chip flashes with `voltage` for 500 ms starting at 275 ms. | A localized response ties the three engineering objects to the greeting. Unsupported `:has()` leaves the complete illustration visible. |
| `Projects.tsx` | Hover or focus lifts the article over 180 ms and runs `work-sweep` across the banner for 540 ms. Native details reveal the stack with `stack-open` over 180 ms. | Preserves keyboard use and independent card disclosures. |
| `Skills.tsx` | `skills-travel` translates two equal groups by half their combined width over `--strip` with linear easing. Hover or the checkbox pauses playback. | The seam repeats exactly. The static skill lists provide the accessible content. |

## Reusing the system

Keep one `MotionController` in the page composition and the CSS imports in the root layout. To add a section, include a regular link to its ID in `components/Navigation.tsx` and use the same shell structure.

```tsx
<section id="research" tabIndex={-1} aria-labelledby="research-heading" className="portfolio-section">
  <div className="portfolio-shell">
    <p className="portfolio-kicker">Experiments</p>
    <h2 id="research-heading" className="portfolio-section-title">Research</h2>
  </div>
</section>
```

The controller discovers sections on mount. For new support elements, extend the support selector in `revealSection`. Reuse `.work-item` or `.skills-card` for batched cards. Keep headings plain text so the temporary split never flattens interactive descendants. For a future standalone route, mount the controller in that page and use this markup for its local links. Cross-route exit orchestration would require integration with the router.

## Accessibility, cleanup and verification

- CSS exposes the complete layout by default. Reduced motion disables entrances, rollover motion and continuous animation, hides decorative motion controls and keeps the static skills lists. A change to the OS preference tears down running effects. CSS anchor smoothing applies only without Lenis and when motion is allowed.
- The hero and strip pause out of view with IntersectionObserver. The pause controls work independently. Each section has a replaceable GSAP context. Cleanup reverts triggers, splits and entrance styles, disconnects observers, cancels navigation and removes global listeners. Module load errors leave the server-rendered page usable.
- Production build, lint and TypeScript checks passed. Next.js reported 89.7 kB first-load JS for the home page, up from 88.8 kB. The three deferred motion chunks transferred about 56.4 kB compressed in the local browser run. They load after hydration when motion is allowed.
- Brave checks covered 320 × 568 with reduced motion, 375 × 667 without JavaScript, 390 × 844 with touch emulation, 768 × 1024 with a direct About link, and 1360 × 850 on desktop. Checks included menu Tab and Escape, header offset, project disclosure, rapid navigation, interruption, Back and Forward focus, pause controls and horizontal overflow. Automated axe checks using WCAG 2.0 and 2.1 A/AA tags reported zero violations in the final mobile Contact and reduced-motion desktop Home states.
- At 1280 × 800, the scroll test observed staggered card opacity, the 12 px parallax limit, offscreen pause and word opacity progressing from 0.77 to 1. Two preference toggles restored the original paragraphs and remounted one set of word spans. Resizing during entry to 320 px left no horizontal overflow. Blocking the deferred scripts still allowed Work to land below the header with visible cards.
- One 1.6 s Home-to-About sample at 1280 × 800 recorded a 16.7 ms median and 16.8 ms 95th percentile between animation frame callbacks, both normally and with DevTools 4× CPU throttling. Neither run recorded a gap above 50 ms. These are short headless Chromium measurements. They do not establish GPU presentation rate or performance on physical budget phones, Safari or Firefox.
- To repeat the checks, run `npm ci`, `npm run build`, then `npm start`. Open the local server at the above sizes, use the controls and history in both directions, test reduced motion live, and record the Home-to-About jump in the browser Performance panel.

### Typography refresh verification

After the palette, header and type changes, the production build reported 89.8 kB of first-load JavaScript. The three additional Latin WOFF2 fonts total about 37 kB. I checked nine viewport sizes in Brave from 320 × 568 to 1440 × 768, including reduced motion at 360 px and disabled JavaScript at 375 px. The Contact link reached the document end with 24 px below the copyright in each test.

At 1360 × 850, the measured capital H height was between 85.6 and 85.8 px across all three faces. The surname stayed centered and measured 547 to 549 px wide. At 390 × 844 it measured 286 to 287 px. At that stage I verified the original hover wave, all four questions, the pause control, menu navigation, browser Back and the Contact accessibility scan at desktop and mobile sizes.

The version before the individual letter hover and staggered type changes is `63d38e4654e208b1e77e8bd164cd0eb7ea16f539`.
