import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const tempDir = mkdtempSync(path.join(os.tmpdir(), "consud-atend-"));
process.env.SQLITE_PATH = path.join(tempDir, "test.db");

import { closeDatabase, db } from "../lib/db";
import { runSeed } from "../scripts/seed";
import { serviceRequestCreateSchema } from "../lib/domain";
import { getAtendimentoStats } from "../lib/queries";
import { POST as createRequest } from "../app/api/atendimento/route";
import { POST as lookupRequest } from "../app/api/atendimento/consulta/route";

describe("e-SIC e Ouvidoria", () => {
  before(async () => {
    await runSeed();
  });

  after(async () => {
    await closeDatabase();
    rmSync(tempDir, { recursive: true, force: true });
  });

  it("rejeita pedido anônimo no e-SIC conforme exige a LAI", () => {
    const parsed = serviceRequestCreateSchema.safeParse({
      channel: "esic",
      manifestationType: "Pedido de Informação",
      anonymous: true,
      subject: "Cópia de contrato",
      description: "Solicito cópia integral do contrato 012/2026.",
    });
    assert.equal(parsed.success, false);
  });

  it("permite manifestação anônima na Ouvidoria e cria protocolo + consulta", async () => {
    const req = new Request("http://localhost:3000/api/atendimento", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        host: "localhost:3000",
        origin: "http://localhost:3000",
      },
      body: JSON.stringify({
        channel: "ouvidoria",
        manifestationType: "Sugestão",
        anonymous: true,
        municipality: "Jataí",
        subject: "Horário ampliado para exames",
        description: "Sugiro disponibilizar coleta laboratorial a partir das 6h30.",
      }),
    });

    const createRes = await createRequest(req);
    assert.equal(createRes.status, 201);
    const created = (await createRes.json()) as {
      protocol: string;
      trackingCode: string;
      status: string;
    };
    assert.ok(created.protocol.startsWith("CONSUD-"));
    assert.equal(created.trackingCode.length, 6);

    const lookupReq = new Request("http://localhost:3000/api/atendimento/consulta", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        host: "localhost:3000",
        origin: "http://localhost:3000",
      },
      body: JSON.stringify({
        protocol: created.protocol,
        trackingCode: created.trackingCode,
      }),
    });
    const lookupRes = await lookupRequest(lookupReq);
    assert.equal(lookupRes.status, 200);
    const found = (await lookupRes.json()) as { subject: string };
    assert.equal(found.subject, "Horário ampliado para exames");

    // Garante que dados de identificação não foram gravados no registro anônimo
    const saved = await db()
      .prepare("SELECT requester_name, requester_email FROM service_requests WHERE protocol = ?")
      .get(created.protocol);
    assert.equal(saved?.requester_name, "");
    assert.equal(saved?.requester_email, "");
  });

  it("calcula estatísticas públicas consolidadas", async () => {
    const stats = await getAtendimentoStats();
    assert.ok(stats.byChannel.some((c) => c.channel === "esic" && c.total >= 2));
    assert.ok(stats.byChannel.some((c) => c.channel === "ouvidoria" && c.total >= 2));
  });
});
