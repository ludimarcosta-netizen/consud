import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { listServiceRequests } from "@/lib/queries";
import { jsonError } from "@/lib/errors";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await requireUser();
    const url = new URL(request.url);
    const channelParam = url.searchParams.get("channel");
    const channel =
      channelParam === "esic" || channelParam === "ouvidoria" ? channelParam : undefined;
    const q = url.searchParams.get("q") || undefined;
    const items = await listServiceRequests({ channel, q, limit: 200 });
    return NextResponse.json({ items });
  } catch (error) {
    return jsonError(error);
  }
}
