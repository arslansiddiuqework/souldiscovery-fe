import { NextRequest, NextResponse } from "next/server";
import { getBackendUrl } from "@/lib/getBackendUrl";
import { clientIpHeaders } from "@/lib/clientIpHeaders";
import { extractToken, setAuthCookie } from "@/lib/server/auth-cookie";

export async function POST(req: NextRequest) {
  const body = await req.json();

  try {
    const API_URL = getBackendUrl();
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...clientIpHeaders(req) },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }
    // Keep the JWT out of browser JavaScript: store it as an httpOnly cookie.
    const { token, body: safeBody } = extractToken(data);
    const response = NextResponse.json(safeBody, { status: res.status });
    if (token) setAuthCookie(response, token);
    return response;
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { message: "Failed to register. Backend API is unavailable." },
      { status: 500 }
    );
  }
}
