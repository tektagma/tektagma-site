import Link from "next/link";
import { btnPrimary } from "../lib/site";

const fieldClass =
  "mt-2 w-full rounded-md border border-navy/15 bg-white px-3 py-2.5 text-body outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15";

export default function SmsSignupForm({ error = false }) {
  return (
    <form
      method="POST"
      action="/api/sms"
      className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-navy">
          Name
          <input
            name="name"
            autoComplete="name"
            required
            className={fieldClass}
          />
        </label>
        <label className="block text-sm font-medium text-navy">
          Mobile number
          <input
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            className={fieldClass}
          />
        </label>
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
          className="mt-1 h-4 w-4 shrink-0 accent-navy"
        />
        <span>
          I agree to receive job notification text messages from TekTagma. Message frequency varies.
          Message and data rates may apply. Reply STOP to opt out, HELP for help. See our{" "}
          <Link href="/privacy" className="font-medium text-navy underline underline-offset-4">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="font-medium text-navy underline underline-offset-4">
            Terms
          </Link>
          .
        </span>
      </label>

      {error ? (
        <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          Enter your name and mobile number, and check the box to agree before signing up.
        </p>
      ) : null}

      <button type="submit" className={`${btnPrimary} mt-6 w-full sm:w-auto`}>
        Sign up
      </button>
    </form>
  );
}
