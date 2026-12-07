import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, gateToken } from "@/lib/gate";

export async function proxy(request: NextRequest) {
  const token = await gateToken();
  // shortcut: with no APP_PASSWORD the gate is off, so `next dev` needs no env;
  // set APP_PASSWORD in the deploy environment to turn it on.
  if (!token || request.cookies.get(GATE_COOKIE)?.value === token) return;

  const url = request.nextUrl.clone();
  url.pathname = "/unlock";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!unlock|_next|images/|icon\\.png|apple-icon\\.png|favicon\\.ico).*)",
  ],
};
