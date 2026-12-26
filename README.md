# lambdalisue.github.io

The portfolio of [Λlisue](https://github.com/lambdalisue), in English (`/`) and Japanese (`/ja/`).

Built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `master`. The page ships no JavaScript.

## Development

With Nix, `nix develop` gives Node.js, just and Python. Without it, Node.js 24 and Python 3 are enough.

```sh
just install   # npm install
just dev       # dev server with hot reload
just check     # type check, build, link check
just preview   # serve dist/
just images    # redraw public/social.png and public/apple-touch-icon.png
```

## Adding a project

Every word on the page, in both languages, is in `src/data.ts`. An app, or a plugin or command that is featured like one, also needs a picture in `src/assets/screenshots/`, a code example, or both. An app has its icon in `public/icons/` too.

Icons and pictures are copies from the repository of each project or of its site. When one changes there, copy it again. Paneleter's picture is the demo on its site, captured with the panels shown. The pictures of the plugins and of cclens were taken in a demo setup, with sample data; in nvim-aibo's, the answers of Claude Code are scripted. The names and logos belong to those projects and follow their trademark policies.

Fonts: [Manrope](https://fonts.google.com/specimen/Manrope) for Latin and [Murecho](https://fonts.google.com/specimen/Murecho) for Japanese, both self-hosted through Fontsource.
