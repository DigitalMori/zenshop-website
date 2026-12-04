/** Services and technologies ZenShop works with, grouped by role. */

export type IntegrationCategory = 'Payments' | 'Marketing & auth' | 'Translation & AI' | 'Infrastructure';

export interface Integration {
  name: string;
  /** Tabler Icons 2.47.0 name, without the `ti-` prefix. */
  icon: string;
  category: IntegrationCategory;
  /** Shipped as a ZenShop plugin (counted in the stats). */
  plugin?: boolean;
}

export const integrationCategories: IntegrationCategory[] = [
  'Payments',
  'Marketing & auth',
  'Translation & AI',
  'Infrastructure',
];

export const integrations: Integration[] = [
  { name: 'Stripe', icon: 'brand-stripe', category: 'Payments', plugin: true },
  { name: 'Stripe Checkout', icon: 'brand-stripe', category: 'Payments', plugin: true },
  { name: 'Google Pay', icon: 'brand-google', category: 'Payments', plugin: true },
  { name: 'PayPal', icon: 'brand-paypal', category: 'Payments' },

  { name: 'Meta Catalog', icon: 'brand-meta', category: 'Marketing & auth', plugin: true },
  { name: 'Meta Pixel', icon: 'brand-meta', category: 'Marketing & auth', plugin: true },
  { name: 'WhatsApp', icon: 'brand-whatsapp', category: 'Marketing & auth', plugin: true },
  { name: 'Meta login', icon: 'brand-facebook', category: 'Marketing & auth', plugin: true },
  { name: 'ALTCHA', icon: 'shield-check', category: 'Marketing & auth', plugin: true },
  { name: 'hCaptcha', icon: 'shield-check', category: 'Marketing & auth', plugin: true },
  { name: 'reCAPTCHA', icon: 'shield-check', category: 'Marketing & auth', plugin: true },

  { name: 'DeepL', icon: 'language', category: 'Translation & AI' },
  { name: 'Azure Translator', icon: 'brand-azure', category: 'Translation & AI' },
  { name: 'Claude', icon: 'message-code', category: 'Translation & AI' },
  { name: 'MCP', icon: 'plug-connected', category: 'Translation & AI' },

  { name: 'Python', icon: 'brand-python', category: 'Infrastructure' },
  { name: 'Docker', icon: 'brand-docker', category: 'Infrastructure' },
  { name: 'MySQL', icon: 'brand-mysql', category: 'Infrastructure' },
  { name: 'SQLite', icon: 'database', category: 'Infrastructure' },
  { name: 'Caddy', icon: 'server', category: 'Infrastructure' },
  { name: 'nginx', icon: 'server', category: 'Infrastructure' },
];
