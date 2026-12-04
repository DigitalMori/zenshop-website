/**
 * Single source of truth for the features shown on the site.
 * Adding or changing a feature is a data change here; components only render it.
 */

export interface Feature {
  title: string;
  text: string;
}

export interface FeatureGroup {
  id: string;
  /** Tabler Icons 2.47.0 name, without the `ti-` prefix. */
  icon: string;
  title: string;
  summary: string;
  items: Feature[];
}

export const featureGroups: FeatureGroup[] = [
  {
    id: 'catalog',
    icon: 'packages',
    title: 'Catalog',
    summary: 'Products with variants, sizes, brands and categories, ready for real-world inventory.',
    items: [
      { title: 'Products and variants', text: 'Variants with their own attributes, sizes, galleries, SKUs and stock, plus size-based pricing.' },
      { title: 'Categories and brands', text: 'Nested category trees, brand pages with logos, related products and product cloning.' },
      { title: 'Barcodes and SKUs', text: 'Automatic SKU generation and barcode support for every variant.' },
      { title: 'Digital product keys', text: 'Sell license keys and codes that are delivered with the order.' },
      { title: 'Filters and facets', text: 'Faceted storefront search with filters, pagination and live stock status.' },
      { title: 'GPSR compliance', text: 'Store the product safety information required by the EU General Product Safety Regulation.' },
      { title: 'In-browser image editor', text: 'Crop, rotate and remove backgrounds with one click. Everything runs on the client with ONNX Runtime Web and MobileSAM.' },
      { title: 'Bulk actions and image import', text: 'Act on many records at once and import product images straight from other websites.' },
    ],
  },
  {
    id: 'selling',
    icon: 'shopping-cart',
    title: 'Checkout and payments',
    summary: 'A server-priced checkout with discounts, gift cards, wallets and multi-currency display.',
    items: [
      { title: 'Server-side pricing', text: 'Quotes, taxes and totals are always computed on the server, never trusted from the browser.' },
      { title: 'Payments', text: 'PayPal in the core; Stripe, Stripe Checkout and Google Pay as plugins.' },
      { title: 'Discount codes and rules', text: 'Coupon codes and automatic discount rules on products and orders.' },
      { title: 'Gift cards', text: 'Issue, sell and redeem gift cards with a full ledger and printable PDFs.' },
      { title: 'Preorders', text: 'Take orders for products that are not in stock yet.' },
      { title: 'Multi-currency', text: 'Show prices in the visitor’s currency with automatic exchange rates.' },
      { title: 'Shipping', text: 'Configurable shipping strategies with validation at checkout.' },
      { title: 'Withdrawals', text: 'Customers can exercise their right of withdrawal from their account.' },
    ],
  },
  {
    id: 'pos',
    icon: 'cash',
    title: 'In-store sales',
    summary: 'Sell in your physical shop from the same back office, with one stock and one order history.',
    items: [
      { title: 'Point of sale', text: 'A cash register in the browser that shares stock and customers with the online store.' },
      { title: 'Barcode scanner', text: 'Scan products from a USB scanner or the device camera.' },
      { title: 'Health card scanning', text: 'Find or create customers by scanning their Italian health card.' },
      { title: 'Unified orders', text: 'Online orders and in-store sales in one list, filterable by channel.' },
    ],
  },
  {
    id: 'invoicing',
    icon: 'file-invoice',
    title: 'Invoicing and tax',
    summary: 'Invoices, credit notes and electronic invoicing built in, not bolted on.',
    items: [
      { title: 'Invoices and credit notes', text: 'Generate invoices and credit notes as PDF documents straight from orders.' },
      { title: 'Electronic invoicing', text: 'FatturaPA and EN 16931 formats, with automatic receipt tracking.' },
      { title: 'Tax rules and reports', text: 'Tax rates per product and country, tax reports and automatic VAT number checks.' },
      { title: 'Purchasing', text: 'Suppliers, purchases, scheduled purchases and purchase invoice archive and export.' },
    ],
  },
  {
    id: 'customers',
    icon: 'shield-lock',
    title: 'Customers and security',
    summary: 'A customer workspace for your staff and strong protection for every account.',
    items: [
      { title: 'Customer directory', text: 'Searchable master-detail workspace with purchase history, gift cards, preorders and encrypted internal notes.' },
      { title: 'Two-factor authentication', text: 'TOTP two-factor sign-in, forced password changes and session revocation.' },
      { title: 'Social sign-in', text: 'OAuth sign-in, including Meta login as a plugin.' },
      { title: 'Email verification', text: 'Customers confirm their address before ordering; unconfirmed accounts are purged automatically.' },
      { title: 'Captcha of your choice', text: 'ALTCHA, hCaptcha or reCAPTCHA, each as a plugin.' },
      { title: 'Permissions and audit', text: 'Fine-grained back-office permissions and an audit trail of sensitive actions.' },
    ],
  },
  {
    id: 'content',
    icon: 'layout-dashboard',
    title: 'Content and design',
    summary: 'Design the storefront visually, without touching a line of code.',
    items: [
      { title: 'Drag-and-drop builder', text: 'Build pages and layouts with a GrapesJS-based visual editor and reusable widgets.' },
      { title: 'Pages and menus', text: 'Static pages, legal page templates and nested navigation menus.' },
      { title: 'Themes and branding', text: 'Store logo, favicon, colors and themes from the back office.' },
      { title: 'Product carousels', text: 'Hand-picked or rule-based carousels, with optional shuffle and rotation.' },
      { title: 'Email templates', text: 'Edit transactional emails visually, with per-language versions.' },
      { title: 'Newsletters', text: 'Write and send newsletters to your customers.' },
    ],
  },
  {
    id: 'i18n',
    icon: 'language',
    title: 'Global by default',
    summary: 'A multilingual store with automatic translation that respects human work.',
    items: [
      { title: 'Multilingual storefront', text: 'English and Italian bundled; add more languages with standard gettext catalogs.' },
      { title: 'Automatic translation', text: 'Products, categories, pages, menus, emails and UI catalogs translated through DeepL or Azure.' },
      { title: 'Quota-aware', text: 'Monthly character budgets per provider, with automatic fallback to the next one.' },
      { title: 'Human work wins', text: 'Reviewed translations are never overwritten; a translation memory avoids paying twice.' },
    ],
  },
  {
    id: 'ai',
    icon: 'terminal-2',
    title: 'AI and automation',
    summary: 'An assistant for your staff and an open door for AI agents.',
    items: [
      { title: 'Back-office assistant', text: 'Ask questions and get help inside the back office, powered by Claude.' },
      { title: 'MCP server', text: 'Connect AI agents to your store through the Model Context Protocol, secured with OAuth.' },
      { title: 'AI tools', text: 'AI-assisted helpers for catalog, email and template work.' },
      { title: 'Background jobs', text: 'Translation queue, cache cleanup, VAT checks, e-invoice receipts and more, running on their own.' },
    ],
  },
  {
    id: 'plugins',
    icon: 'puzzle',
    title: 'Plugins',
    summary: 'Extend ZenShop without forking it. Each plugin ships its own code, pages and translations.',
    items: [
      { title: 'Payments', text: 'Stripe, Stripe Checkout and Google Pay.' },
      { title: 'Meta integrations', text: 'Meta Catalog, Meta Pixel tracking, WhatsApp and Meta login.' },
      { title: 'Captcha', text: 'ALTCHA, hCaptcha and reCAPTCHA.' },
      { title: 'Business tools', text: 'Margin calculator and more, with back-office pages of their own.' },
    ],
  },
  {
    id: 'operations',
    icon: 'server-cog',
    title: 'Operations',
    summary: 'Self-hosted and self-updating, with zero downtime.',
    items: [
      { title: 'Signed self-updates', text: 'Ed25519-signed releases, anti-downgrade checks and one-click updates from the back office.' },
      { title: 'Zero-downtime deploys', text: 'Blue/green switch behind Caddy or nginx, with automatic rollback on failure.' },
      { title: 'systemd or Docker', text: 'Run on a plain server or in containers; MySQL or SQLite.' },
      { title: 'Health and readiness', text: '/health and /ready probes, traffic analytics and built-in caching.' },
    ],
  },
];
