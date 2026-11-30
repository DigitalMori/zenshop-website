# ZenShop website

The showcase site for [ZenShop](https://github.com/DigitalMori/ZenShop), the open-source e-commerce platform.
Built with [Astro](https://astro.build) and published to GitHub Pages at
<https://digitalmori.github.io/zenshop-website/>.

## Development

```bash
npm install
npm run dev       # http://localhost:4321/zenshop-website/
npm run build     # static output in dist/
npm run preview
```

## Structure

| Path | Purpose |
| :--- | :--- |
| `src/data/features.ts` | All feature content. Add or change a feature here; components only render it. |
| `src/data/site.ts` | Site name, description and external links. |
| `src/components/` | One component per section (hero, feature grid, architecture, updates, get started…). |
| `src/pages/` | `index` (landing page), `features` (full tour), `404`. |
| `src/styles/global.css` | Design tokens (light and dark) and shared styles. |

The look follows ZenShop's own theme: the default palette (`#020617`, `#f8fafc`, accent `#32c6a5`),
the Inter typeface (self-hosted in `public/fonts`, SIL OFL 1.1), the ZenShop logo and favicon from
`app/static/zenshop`, and [Tabler Icons 2.47.0](https://tabler.io/icons). The site is dark by default
and switches to ZenShop's light theme when the visitor's system prefers it.

## Deployment

The plugin count in the stats bar is read from the public
[ZenShop Workshop](https://zenshop-workshop.digitalmori.dev) catalog (`/api/v1/catalog`) at build time,
because the Workshop does not allow cross-origin reads from the browser. If the Workshop cannot be reached,
the build still succeeds and the stat falls back to the number of bundled plugins.

Every push to `main`, and a scheduled run every day at 05:17 UTC, builds the site and deploys it through `.github/workflows/deploy.yml`.

## License

The website code and content are released under the MIT license (see [LICENSE](LICENSE)).
ZenShop itself is licensed under the GNU AGPL-3.0.
