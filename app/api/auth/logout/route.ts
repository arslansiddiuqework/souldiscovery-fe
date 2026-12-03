import { NextRequest, NextResponse } from "next/server";
import { getBackendUrl } from "@/lib/getBackendUrl";
import { clearAuthCookie, getAuthHeader } from "@/lib/server/auth-cookie";

export async function POST(req: NextRequest) {
  const token = getAuthHeader(req);

  // The API's logout is stateless (the JWT stays valid until expiry), so the
  // cookie is what actually ends the browser session. Always clear it, even if
  // the backend call fails.
  const response = NextResponse.json({ message: "Logged out successfully" });
  clearAuthCookie(response);

  if (token) {
    try {
      const API_URL = getBackendUrl();
      await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        headers: { Authorization: token },
      });
    } catch (error) {
      console.error(
        "Logout: backend unavailable",
        error instanceof Error ? error.message : "unknown"
      );
    }
  }

  return response;
}
