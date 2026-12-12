import Link from "next/link";
import BrandLockup from "./BrandLockup";
import { LEGAL_LINKS, NAV_LINKS, publicProductLinks, SITE } from "../lib/site";

const FOOTER_NAV_LINKS = [
  ...NAV_LINKS.slice(0, 2),
  { href: "/construction", label: "Products" },
  ...NAV_LINKS.slice(2),
  ...LEGAL_LINKS,
  { href: "/sms", label: "Text Message Sign-Up" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-1">
          <BrandLockup variant="light" />
          <p className="max-w-sm text-sm leading-6 text-white/75">{SITE.footerTagline}</p>
        </div>

        <nav aria-label="Footer">
          <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-amber uppercase">
            Navigate
          </p>
          <ul className="space-y-2 text-sm text-white/80">
            {FOOTER_NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white hover:underline underline-offset-4">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products">
          <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-amber uppercase">
            Products
          </p>
          <ul className="space-y-3 text-sm text-white/80">
            {publicProductLinks().map((item) => (
              <li key={item.href}>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label === "CryptoLivePulse" ? "CryptoLivePulse.com" : item.label}
                  </a>
                ) : (
                  <Link href={item.href} className="hover:text-white hover:underline underline-offset-4">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-amber uppercase">
            Service area
          </p>
          <p className="text-sm leading-6 text-white/80">{SITE.serviceArea}</p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-4 inline-block text-sm font-medium text-amber hover:underline underline-offset-4"
          >
            {SITE.email}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-white/55 sm:flex-row">
          <p>{SITE.copyright}</p>
          <nav aria-label="Legal" className="flex items-center gap-4">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-white hover:underline underline-offset-4"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
