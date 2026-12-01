import { NextRequest } from "next/server";
import { forwardCommunityForm } from "../proxy";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  return forwardCommunityForm(req, "newsletter");
}
