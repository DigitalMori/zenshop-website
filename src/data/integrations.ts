/** Services and technologies ZenShop works with, shown in the integrations strip. */

export interface Integration {
  name: string;
  /** Tabler Icons 2.47.0 name, without the `ti-` prefix. */
  icon: string;
  /** Shipped as a ZenShop plugin (counted in the stats). */
  plugin?: boolean;
}

export const integrations: Integration[] = [
  { name: 'Stripe', icon: 'brand-stripe', plugin: true },
  { name: 'Stripe Checkout', icon: 'brand-stripe', plugin: true },
  { name: 'Google Pay', icon: 'brand-google', plugin: true },
  { name: 'PayPal', icon: 'brand-paypal' },
  { name: 'Meta Catalog', icon: 'brand-meta', plugin: true },
  { name: 'Meta Pixel', icon: 'brand-meta', plugin: true },
  { name: 'WhatsApp', icon: 'brand-whatsapp', plugin: true },
  { name: 'Meta login', icon: 'brand-facebook', plugin: true },
  { name: 'ALTCHA', icon: 'shield-check', plugin: true },
  { name: 'hCaptcha', icon: 'shield-check', plugin: true },
  { name: 'reCAPTCHA', icon: 'shield-check', plugin: true },
  { name: 'DeepL', icon: 'language' },
  { name: 'Azure Translator', icon: 'brand-azure' },
  { name: 'Claude', icon: 'message-code' },
  { name: 'MCP', icon: 'plug-connected' },
  { name: 'Docker', icon: 'brand-docker' },
  { name: 'MySQL', icon: 'brand-mysql' },
  { name: 'SQLite', icon: 'database' },
  { name: 'Caddy', icon: 'server' },
  { name: 'nginx', icon: 'server' },
  { name: 'Python', icon: 'brand-python' },
];
