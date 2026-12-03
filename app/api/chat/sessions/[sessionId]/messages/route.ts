import { NextRequest, NextResponse } from "next/server";
import { getBackendUrl } from "@/lib/getBackendUrl";
import { getAuthHeader } from "@/lib/server/auth-cookie";

export async function POST(
  req: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  try {
    const { sessionId } = params;
    const body = await req.json();
    const { message, clientRequestId, source } = body;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const authHeader = getAuthHeader(req);
    if (!authHeader) {
      return NextResponse.json(
        { error: "Authorization header is required" },
        { status: 401 }
      );
    }

    const BACKEND_API_URL = getBackendUrl();
    const response = await fetch(
      `${BACKEND_API_URL}/chat/sessions/${encodeURIComponent(sessionId)}/messages`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify({ message, clientRequestId, source }),
      }
    );

    if (!response.ok) {
      let errorMessage = "Failed to send message";
      try {
        const error = await response.json();
        errorMessage = error.message || error.error || errorMessage;
      } catch (e) {}
      console.error("Failed to send message:", errorMessage);
      return NextResponse.json(
        { error: errorMessage, message: errorMessage },
        { status: response.status }
      );
    }

    // Return the response body directly to stream it to the client
    return new Response(response.body, {
      headers: {
        "Content-Type": "application/x-ndjson",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (error) {
    console.error("Error sending message:", error);
    return NextResponse.json(
      { error: "Failed to send message. Backend API is unavailable." },
      { status: 500 }
    );
  }
}
