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

Icons come from [Tabler Icons 2.47.0](https://tabler.io/icons), the same set ZenShop uses.

## Deployment

Every push to `main` builds the site and deploys it through `.github/workflows/deploy.yml`.

## License

The website code and content are released under the MIT license (see [LICENSE](LICENSE)).
ZenShop itself is licensed under the GNU AGPL-3.0.
