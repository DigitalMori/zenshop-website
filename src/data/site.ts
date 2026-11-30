/** Site-wide settings and links, kept apart from page content. */
const repo = 'https://github.com/DigitalMori/ZenShop';

export const site = {
  name: 'ZenShop',
  tagline: 'Open-source e-commerce, built to stay yours.',
  description:
    'ZenShop is an open-source, self-hosted e-commerce platform built with FastAPI: catalog, checkout, point of sale, invoicing, translations, plugins and zero-downtime updates in one place.',
  license: 'AGPL-3.0',
  links: {
    repo,
    changelog: `${repo}/blob/main/CHANGELOG.md`,
    deployGuide: `${repo}/blob/main/deploy/README.md`,
    contributing: `${repo}/blob/main/CONTRIBUTING.md`,
    security: `${repo}/blob/main/SECURITY.md`,
    license: `${repo}/blob/main/LICENSE`,
    issues: `${repo}/issues`,
    workshop: 'https://zenshop-workshop.digitalmori.dev',
  },
};

/** Builds an internal URL that respects the configured base path. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
