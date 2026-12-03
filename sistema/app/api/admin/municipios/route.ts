import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auditLog, checkOrigin, requireRole, requireUser } from "@/lib/auth";
import { municipalityInputSchema } from "@/lib/domain";
import { listMunicipalities } from "@/lib/queries";
import { jsonError } from "@/lib/errors";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireUser();
    const items = await listMunicipalities(true);
    return NextResponse.json({ items });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await requireRole(["admin", "revisor"]);
    const input = municipalityInputSchema.parse(await request.json());

    const id = randomUUID();
    const now = new Date().toISOString();

    await db()
      .prepare(
        `INSERT INTO municipalities
         (id, name, ibge_code, mayor_name, ratification_law, population, health_region, annual_rateio, status, website, created_at, updated_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?)`,
      )
      .run(
        id,
        input.name,
        input.ibgeCode,
        input.mayorName,
        input.ratificationLaw,
        input.population,
        input.healthRegion,
        input.annualRateio,
        input.status,
        input.website,
        now,
        now,
      );

    await auditLog(user.id, user.name, "municipality.create", "municipality", id, {
      name: input.name,
    });

    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
