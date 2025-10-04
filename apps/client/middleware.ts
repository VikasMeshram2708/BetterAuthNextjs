import { NextRequest, NextResponse } from "next/server";
import { auth } from "./auth";
import { headers } from "next/headers";

export default async function middleware(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  console.log("se-mid", session);
  if (!session?.user) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  return NextResponse.next();
}
export const config = {
  runtime: "nodejs",
  matcher: ["/dashboard"],
};
