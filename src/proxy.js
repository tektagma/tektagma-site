import { NextResponse } from "next/server";
import { allowsStateChange } from "./lib/sec-fetch-site";

const MUTATING = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export function proxy(request) {
  if (!MUTATING.has(request.method)) {
    return NextResponse.next();
  }

  if (allowsStateChange(request)) {
    return NextResponse.next();
  }

  return new NextResponse("Forbidden", {
    status: 403,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
