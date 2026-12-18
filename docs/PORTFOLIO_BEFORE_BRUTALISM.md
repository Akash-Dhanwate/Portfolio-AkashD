# Portfolio before the brutalist redesign

The starting checkout was clean on `test-code` at commit `db8aaffccb0a6c838e29ab38acd60851b2bcbf5b`. It had a dark red-and-black portrait hero, a short CSS entrance, a static tagline, a biography, a static skills grid, five text-led project cards, and a social footer. The production build previously reported 87.6 kB of first-load JavaScript.

For a separate preview of the previous design, run `git worktree add --detach ../portfolio-before-brutalism db8aaffccb0a6c838e29ab38acd60851b2bcbf5b` from the repository root. To restore the design on your current branch, save any local edits first and revert the redesign commit once it has been committed. The earlier snapshot is documented in [PORTFOLIO_BEFORE_REFRESH.md](PORTFOLIO_BEFORE_REFRESH.md).

## Before the forest-green variation

Commit `97a72cd5c05a9f3b4a9880550893d298287f8613` has the yellow hero, Syne headings, blue About panel, purple Skills panel, and black footer. To preview that version without affecting the working tree, use `git worktree add --detach ../portfolio-brutalist 97a72cd5c05a9f3b4a9880550893d298287f8613`.

## Before the centered hero

The preceding forest-green design is at `6b498af`. It used an arched portrait frame with a one-time entrance and standard anchor jumps. Preview it separately with `git worktree add --detach ../portfolio-forest-portrait 6b498af`.
