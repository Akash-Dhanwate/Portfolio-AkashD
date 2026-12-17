# Portfolio before the performance and accessibility refresh

This snapshot was taken before editing application files. It includes the local portrait hero changes already present on top of commit `ad620560893ba74b866c485bc4b8b76ea7862087`. The snapshot archive contains source, assets, configuration, and the existing review. It excludes dependencies, generated builds, and Git metadata.

## What was on the site

- Fixed pill navigation with Home, Work, About, and Contact anchors.
- A dark red-and-black hero with Syne headings, Outfit body copy, two section links, and a single 49 KiB portrait. A short CSS zoom and light fade ran on entry and respected reduced motion. The old 105-frame sequence had already been removed.
- A static “Crafting the Future” band, followed by a biography with five scroll-entry heading animations.
- A looping technology-logo marquee with a pause button, duplicate visual groups, and a static reduced-motion layout.
- Five fixed-height project cards with Framer Motion reveals and hover effects. Each used the same 641,414-byte source PNG through Next.js Image optimization.
- A contact section with scroll-entry animations, nested animated hover effects, and links to GitHub, LinkedIn, X, and Instagram.
- Build output reported 148 kB of first-load JavaScript for the homepage.

## Restore the exact pre-refresh site

Keep a copy or commit of any changes made since this snapshot that you want to preserve. The restore commands replace `src/`, `public/`, and the listed files with their snapshot versions. The dry run shows what will be overwritten or removed. Run from the repository root.

```sh
snapshot_dir="$(mktemp -d)"
tar -xzf docs/portfolio-before-refresh.tar.gz -C "$snapshot_dir"
rsync -avn --delete "$snapshot_dir/src/" src/
rsync -avn --delete "$snapshot_dir/public/" public/
```

After reviewing the dry run, restore the snapshot:

```sh
rsync -av --delete "$snapshot_dir/src/" src/
rsync -av --delete "$snapshot_dir/public/" public/
cp "$snapshot_dir"/{CODE_REVIEW.md,README.md,package.json,package-lock.json,next.config.mjs,next-env.d.ts,tsconfig.json,tailwind.config.ts,postcss.config.mjs,.eslintrc.json,.gitignore} ./
npm ci
npm run build
```

The two snapshot files are kept in `docs/`, outside the publicly served asset directory.
