# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences, served equally:

1. **Developers and technical agencies** evaluating the architecture, stack, API surface, plugin model, and deployment path to self-host e-commerce stores for themselves or clients.
2. **Independent merchants (online and brick-and-mortar)** seeking a self-hosted, zero-SaaS-fee alternative to platforms like Shopify or WooCommerce where they own their store, code, and customer data.

## Product Purpose

`zenshop-website` is the public showcase site for **ZenShop** (`https://github.com/DigitalMori/ZenShop`), an open-source, self-hosted e-commerce and point-of-sale platform built on FastAPI.

Success means a visitor quickly understands what ZenShop covers end-to-end, trusts its engineering and operational model (signed zero-downtime updates, layered FastAPI codebase, EU compliance), and takes a concrete next step: inspecting the repository on GitHub, browsing the full feature tour, or cloning and running ZenShop locally.

## Positioning

ZenShop combines three mechanisms rarely found together in one self-hosted open-source platform:

1. **All-in-one self-hosted commerce without vendor lock-in:** online storefront, visual page builder (GrapesJS), in-store POS sharing one inventory/order history, invoicing, plugin ecosystem, and signed blue/green zero-downtime self-updates from the back office.
2. **Readable, extensible Python/FastAPI engineering:** strict layered MVC architecture (`Routes -> Controllers -> Services -> Repositories`), OpenAPI/Swagger/ReDoc docs, automated end-to-end tests, plugin system, and built-in AI/MCP server support.
3. **European-ready commerce out of the box:** built-in FatturaPA and EN 16931 electronic invoicing, EU GPSR product safety fields, Italian health-card customer scanning, VAT validation, and quota-aware multilingual translation (DeepL / Azure) that protects human-reviewed copy.

## Operating Context

- Static Astro site deployed to GitHub Pages (`https://digitalmori.github.io/zenshop-website/`) via `.github/workflows/deploy.yml` on every push to `main` and a daily scheduled rebuild (05:17 UTC).
- At build time, `src/lib/workshop.ts` fetches the live plugin count from the ZenShop Workshop catalog (`https://zenshop-workshop.digitalmori.dev/api/v1/catalog`), falling back cleanly to the bundled plugin count if unreachable.
- Visitors evaluate ZenShop across three routes: `/` (landing page), `/features/` (complete 10-area feature tour), and `/404`.
- Developers install and test ZenShop via Git + Python venv + FastAPI/Uvicorn (`sqlite` quick start or Docker Compose + MySQL), and deploy behind Caddy or nginx with systemd or Docker.

## Capabilities and Constraints

- **Product scope:** 10 core modules (Catalog, Checkout & payments, In-store sales/POS, Invoicing & tax, Customers & security, Content & design, Global/i18n, AI & automation, Plugins, Operations) defined in `src/data/features.ts` as single source of truth.
- **Licensing:** ZenShop platform is licensed under GNU AGPL-3.0; this showcase website is MIT licensed.
- **No-fabrication constraint:** Every metric, feature, integration, and operational claim must match verifiable repository or Workshop data. Never invent testimonials, customer counts, benchmarks, pricing tiers, or live demo URLs.
- **Static & zero-runtime-JS resilience:** Core content must remain readable without client-side JavaScript.

## Brand Commitments

- **Name:** ZenShop (never rename).
- **Official assets:** Wordmark `public/logo-light.png` / `public/logo-dark.png` and mark `public/favicon.png` (shared with ZenShop's `app/static/zenshop`).
- **Voice:** Plain, factual, technical yet approachable; no marketing hype or unverified superlatives.
- **Dual theme:** Supports both dark and light modes, respecting system preference and manual visitor toggle.

## Evidence on Hand

- `src/data/features.ts` — verified list of all features across 10 modules.
- `src/data/integrations.ts` — verified core integrations and bundled plugins.
- `src/lib/workshop.ts` — live build-time plugin count from ZenShop Workshop.
- `public/logo-light.png`, `public/logo-dark.png`, `public/favicon.png` — official ZenShop brand assets.
- `src/data/site.ts` — official GitHub repo, changelog, deployment guide, contributing, security, license, issues, and Workshop URLs.
- **Absences (do not fabricate):** No customer testimonials, no third-party press logos, no public live-demo credentials, and no production store case studies are currently provided.

## Product Principles

1. **Ownership first:** Every message reinforces that the merchant and developer own the code, database, and deployment.
2. **Proof over hype:** Show concrete mechanisms (layered architecture, Ed25519 blue/green updates, real CLI install commands, real feature catalog) rather than marketing claims.
3. **Dual clarity:** Keep technical depth immediately scannable for developers while keeping business capabilities clear for merchants.
4. **Honest boundaries:** Only state what ZenShop actually ships; distinguish core features from optional plugins.

## Accessibility & Inclusion

- Maintain WCAG AA contrast (>= 4.5:1) across both dark and light themes.
- Full keyboard navigation (skip link, visible focus rings, `Esc` dismissal), accessible touch targets on mobile, and `prefers-reduced-motion` support.
