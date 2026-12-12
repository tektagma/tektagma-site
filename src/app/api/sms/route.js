import { NextResponse } from "next/server";
import { allowsStateChange } from "../../../lib/sec-fetch-site";

function redirectTo(request, query) {
  const url = new URL("/sms", request.url);
  url.search = query;
  return NextResponse.redirect(url, 303);
}

function hasConsent(form) {
  const value = form.get("consent");
  if (Array.isArray(value)) return value.includes("yes");
  return value === "yes" || value === "on";
}

function isValidMobile(value) {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export async function POST(request) {
  if (!allowsStateChange(request)) {
    return new NextResponse("Forbidden", {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const form = await request.formData();
  const name = String(form.get("name") || "").trim();
  const mobile = String(form.get("mobile") || "").trim();

  if (!name || !isValidMobile(mobile) || !hasConsent(form)) {
    return redirectTo(request, "error=1");
  }

  return redirectTo(request, "ok=1");
}
