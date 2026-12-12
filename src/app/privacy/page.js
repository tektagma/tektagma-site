import Link from "next/link";
import PageHeader from "../components/PageHeader";
import { SITE } from "../lib/site";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How TekTagma collects, uses, and retains name, mobile number, email, and job details for job notifications and service updates.",
};

export default function PrivacyPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        subhead={`Last updated: ${SITE.legalUpdated}`}
      />

      <section className="px-6 py-16 sm:py-24">
        <article className="mx-auto max-w-3xl space-y-8 text-base leading-7 text-muted">
          <p>
            TekTagma is a sole proprietorship. This Privacy Policy explains how TekTagma collects,
            uses, and retains information when you use tektagma.com, request services, or sign up
            for job notification text messages.
          </p>

          <section>
            <h2 className="text-xl font-bold text-navy">Information we collect</h2>
            <p className="mt-3">
              TekTagma may collect the following information that you provide:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Name</li>
              <li>Mobile number</li>
              <li>Email</li>
              <li>Job details (such as assignment, schedule, site, and related service notes)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy">How we use information</h2>
            <p className="mt-3">
              TekTagma uses this information to send job notifications and service updates, including
              job assignment, schedule, request, and appointment messages, and to respond to questions
              about the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy">Mobile information and text messaging</h2>
            <p className="mt-3">
              No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy">Data retention</h2>
            <p className="mt-3">
              TekTagma retains name, mobile number, email, and job details only as long as needed to
              send job notifications, provide the service, and meet recordkeeping obligations. Text
              message consent records are kept until you opt out and for a limited period afterward
              as needed to demonstrate consent. You may request deletion by emailing{" "}
              <a className="font-medium text-navy underline underline-offset-4" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy">Contact</h2>
            <p className="mt-3">
              Questions about this Privacy Policy or your information can be sent to{" "}
              <a className="font-medium text-navy underline underline-offset-4" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              .
            </p>
          </section>

          <p>
            Related pages:{" "}
            <Link href="/terms" className="font-medium text-navy underline underline-offset-4">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/sms" className="font-medium text-navy underline underline-offset-4">
              Text Message Sign-Up
            </Link>
            .
          </p>
        </article>
      </section>
    </main>
  );
}
