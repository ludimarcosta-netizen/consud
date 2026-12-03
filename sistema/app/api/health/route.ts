import { NextResponse } from "next/server";
import { db, getDatabaseEngine } from "@/lib/db";
import { ensureDemoSeedIfEmpty } from "@/lib/auto-seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureDemoSeedIfEmpty();
    const row = await db().prepare("SELECT COUNT(*) AS total FROM transparency_records").get();
    return NextResponse.json({
      status: "ok",
      service: "portal-consud-goias",
      engine: getDatabaseEngine(),
      transparencyRecords: Number(row?.total ?? 0),
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[health]", error);
    return NextResponse.json({ status: "error" }, { status: 503 });
  }
}
