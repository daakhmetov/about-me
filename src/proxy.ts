import { NextResponse, type NextRequest } from "next/server";
import { matchLocale } from "@/i18n/config";

/** Sends "/" to the visitor's language: /ru, /en or /kk. */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/${matchLocale(request.headers.get("accept-language"))}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: "/",
};
