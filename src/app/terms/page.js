import Link from "next/link";
import PageHeader from "../components/PageHeader";
import { SITE } from "../lib/site";

export const metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions for TekTagma services and TekTagma Job Notifications text messages.",
};

export default function TermsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal"
        title="Terms and Conditions"
        subhead={`Last updated: ${SITE.legalUpdated}`}
      />

      <section className="px-6 py-16 sm:py-24">
        <article className="mx-auto max-w-3xl space-y-8 text-base leading-7 text-muted">
          <p>
            These Terms and Conditions govern your use of tektagma.com and related services offered
            by TekTagma, a sole proprietorship. By using this site or signing up for text messages,
            you agree to these terms.
          </p>

          <section>
            <h2 className="text-xl font-bold text-navy">SMS Terms</h2>
            <p className="mt-3">
              Program name: <span className="font-semibold text-navy">TekTagma Job Notifications</span>.
            </p>
            <p className="mt-3">
              Messages are job assignment, schedule, request, and appointment updates (for example,
              crew on the way).
            </p>
            <p className="mt-3">
              Message frequency varies. Message and data rates may apply.
            </p>
            <p className="mt-3">
              Reply STOP to opt out. Reply HELP for help.
            </p>
            <p className="mt-3">
              Carriers are not liable for delayed or undelivered messages.
            </p>
            <p className="mt-3">
              Privacy practices for this program are described in the{" "}
              <Link href="/privacy" className="font-medium text-navy underline underline-offset-4">
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy">Website and services</h2>
            <p className="mt-3">
              Information on this website is for general description of TekTagma services. Quotes,
              timelines, and implementation details are confirmed in writing for each engagement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy">Contact</h2>
            <p className="mt-3">
              Questions about these terms can be sent to{" "}
              <a className="font-medium text-navy underline underline-offset-4" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              .
            </p>
          </section>
        </article>
      </section>
    </main>
  );
}
