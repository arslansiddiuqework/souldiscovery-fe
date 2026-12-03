import { NextRequest, NextResponse } from "next/server";
import { getBackendUrl } from "@/lib/getBackendUrl";
import { clearAuthCookie, getAuthHeader } from "@/lib/server/auth-cookie";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const token = getAuthHeader(req);

  if (!token) {
    return NextResponse.json({ message: "No token provided" }, { status: 401 });
  }

  try {
    const API_URL = getBackendUrl();
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: {
        Authorization: token,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      const response = NextResponse.json(
        { message: "Failed to fetch user data" },
        { status: res.status }
      );
      // Expired or revoked token: drop the dead cookie.
      if (res.status === 401 || res.status === 403) clearAuthCookie(response);
      return response;
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch user data. Backend API is unavailable." },
      { status: 500 }
    );
  }
}
