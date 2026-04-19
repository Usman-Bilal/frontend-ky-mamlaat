import { NextResponse, type NextRequest } from "next/server"
import { getSessionUser } from "@/lib/server-auth"

export async function GET(request: NextRequest) {
  const user = await getSessionUser(request)
  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 })
  }
  return NextResponse.json({ user })
}
