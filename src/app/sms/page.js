import PageHeader from "../components/PageHeader";
import SmsSignupForm from "../components/SmsSignupForm";
import { SITE } from "../lib/site";

export const metadata = {
  title: "Text Message Sign-Up",
  description:
    "Sign up for TekTagma Job Notifications. Message frequency varies. Message and data rates may apply. Reply STOP to opt out, HELP for help.",
};

export default async function SmsPage({ searchParams }) {
  const params = await searchParams;
  const submitted = params?.ok === "1";
  const error = params?.error === "1";

  return (
    <main>
      <PageHeader
        eyebrow="TekTagma Job Notifications"
        title="Text Message Sign-Up"
        subhead="Get job assignment, schedule, request, and appointment updates by text. Message frequency varies. Message and data rates may apply."
      />

      <section className="px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="text-2xl font-bold text-navy">What you will receive</h2>
            <p className="mt-4 leading-7 text-muted">
              TekTagma Job Notifications are operational texts—such as crew on the way, schedule
              changes, and appointment updates. Reply STOP to opt out. Reply HELP for help.
            </p>
            <p className="mt-4 text-sm text-muted">
              Questions?{" "}
              <a className="font-medium text-navy underline underline-offset-4" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </p>
          </div>

          {submitted ? (
            <div
              className="rounded-2xl border border-navy/10 bg-white p-8 shadow-sm"
              role="status"
              aria-live="polite"
            >
              <h2 className="text-2xl font-bold text-navy">Thank you</h2>
              <p className="mt-3 leading-7 text-muted">
                You are signed up for TekTagma Job Notifications. Message frequency varies. Message
                and data rates may apply. Reply STOP to opt out, HELP for help.
              </p>
            </div>
          ) : (
            <SmsSignupForm error={error} />
          )}
        </div>
      </section>
    </main>
  );
}
