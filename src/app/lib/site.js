export const SITE = {
  name: "TekTagma",
  tagline: "Business Operations & Workflow Automation",
  email: "hello@tektagma.com",
  url: "https://tektagma.com",
  sublabel: "BUSINESS OPERATIONS",
  footerTagline: "TekTagma — Business Operations & Workflow Automation",
  serviceArea:
    "Serving Small Businesses Nationwide | In-Person Workflow Audits Across the SF Bay Area (Within 1 Hour of Sunnyvale, CA)",
  copyright: "© 2026 TekTagma. All rights reserved.",
  legalUpdated: "December 11, 2026",
};

export const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services & Solutions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact / Book a Call" },
];

export const SHOW_CRYPTO_LIVE_PULSE = false;

export const PRODUCT_LINKS = [
  {
    id: "construction",
    href: "/construction",
    label: "Construction Bid-to-Cash System",
    description: "End-to-end operations & billing automation for contractors",
    external: false,
  },
  {
    id: "crypto-live-pulse",
    href: "https://cryptolivepulse.com",
    label: "CryptoLivePulse",
    description: "Real-time crypto market intelligence & AI voice alerts",
    external: true,
  },
];

export function publicProductLinks() {
  return PRODUCT_LINKS.filter((item) => item.id !== "crypto-live-pulse" || SHOW_CRYPTO_LIVE_PULSE);
}

export const btnPrimary =
  "inline-flex items-center justify-center rounded-md bg-amber px-6 py-3 text-sm font-semibold text-amber-ink transition hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2";

export const btnSecondaryOnDark =
  "inline-flex items-center justify-center rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

export const btnSecondaryOnLight =
  "inline-flex items-center justify-center rounded-md border border-navy/20 px-6 py-3 text-sm font-semibold text-navy transition hover:bg-navy/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy/40";
