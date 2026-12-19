# Before the typography and color update

The starting checkout on `test-code` was clean at `9e12c24d2541c9e4b6dd2ad6cd34ffb5dbbdfe27`. The hero used Fira Sans Condensed throughout, a green background, a lime CTA, a hover ripple and a centered pause control. Navigation spanned the viewport. The Contact footer inherited a full viewport minimum height. The existing GSAP and Lenis motion system is documented in [MOTION.md](MOTION.md).

To inspect the previous version without disturbing current edits, use `git worktree add --detach ../portfolio-before-type 9e12c24d2541c9e4b6dd2ad6cd34ffb5dbbdfe27`. Run `npm ci` in the separate checkout before testing. Use `git diff 9e12c24 -- src public package.json package-lock.json` to review the tracked changes before restoring individual files.
