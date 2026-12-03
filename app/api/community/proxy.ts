import { NextRequest, NextResponse } from "next/server";
import { getBackendApiUrl } from "@/lib/getBackendUrl";
import { clientIpHeaders } from "@/lib/clientIpHeaders";
import { getAuthHeader } from "@/lib/server/auth-cookie";

/** Forwards a public community form (contact / newsletter) to the API. */
export async function forwardCommunityForm(req: NextRequest, path: string) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...clientIpHeaders(req),
    };
    const auth = getAuthHeader(req);
    if (auth) headers.Authorization = auth;

    const res = await fetch(getBackendApiUrl(`/api/community/${path}`), {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error(`Community ${path} proxy error:`, error);
    return NextResponse.json(
      { message: "We couldn't reach the server. Please try again shortly." },
      { status: 502 }
    );
  }
}
