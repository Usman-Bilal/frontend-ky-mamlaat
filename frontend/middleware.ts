import { NextResponse, type NextRequest } from "next/server"
import { verifySessionToken } from "@/lib/session"

const patientOnlyPrefixes = [
  "/scan",
  "/medical-report-analysis",
  "/results",
  "/recommendations",
  "/booking-confirmation",
] as const

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname
  const token = request.cookies.get("cp_session")?.value
  const session = token ? await verifySessionToken(token) : null

  if (path === "/") {
    if (session?.role === "healthcare") {
      return NextResponse.redirect(new URL("/healthcare", request.url))
    }
    if (session?.role === "patient") {
      return NextResponse.redirect(new URL("/patient", request.url))
    }
    return NextResponse.next()
  }

  if (path.startsWith("/patient")) {
    if (!session) {
      return NextResponse.redirect(new URL("/signin", request.url))
    }
    if (session.role !== "patient") {
      return NextResponse.redirect(new URL("/healthcare", request.url))
    }
    return NextResponse.next()
  }

  if (path.startsWith("/healthcare")) {
    if (!session) {
      return NextResponse.redirect(new URL("/signin", request.url))
    }
    if (session.role !== "healthcare") {
      return NextResponse.redirect(new URL("/patient", request.url))
    }
    return NextResponse.next()
  }

  if (path.startsWith("/professional")) {
    if (!session) {
      return NextResponse.redirect(new URL("/signin", request.url))
    }
    if (session.role !== "healthcare") {
      return NextResponse.redirect(new URL("/patient", request.url))
    }
    return NextResponse.next()
  }

  const blockedForHealthcare = patientOnlyPrefixes.some((p) => path === p || path.startsWith(`${p}/`))
  if (blockedForHealthcare && session?.role === "healthcare") {
    return NextResponse.redirect(new URL("/healthcare", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/",
    "/patient",
    "/patient/:path*",
    "/healthcare",
    "/healthcare/:path*",
    "/scan",
    "/scan/:path*",
    "/medical-report-analysis",
    "/medical-report-analysis/:path*",
    "/results",
    "/results/:path*",
    "/recommendations",
    "/recommendations/:path*",
    "/booking-confirmation",
    "/booking-confirmation/:path*",
    "/professional",
    "/professional/:path*",
  ],
}
