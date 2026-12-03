import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const tempDir = mkdtempSync(path.join(os.tmpdir(), "consud-crud-"));
process.env.SQLITE_PATH = path.join(tempDir, "test.db");

import { closeDatabase, db } from "../lib/db";
import { runSeed } from "../scripts/seed";
import { transparencyRecordInputSchema, newsInputSchema, municipalityInputSchema } from "../lib/domain";
import { listAuditLogs } from "../lib/queries";
import { auditLog } from "../lib/auth";

describe("Validações de domínio do painel administrativo e auditoria", () => {
  before(async () => {
    await runSeed();
  });

  after(async () => {
    await closeDatabase();
    rmSync(tempDir, { recursive: true, force: true });
  });

  it("valida criação de registro de transparência e rejeita data inválida", () => {
    const ok = transparencyRecordInputSchema.safeParse({
      module: "despesas",
      exerciseYear: 2026,
      referenceDate: "2026-12-01",
      code: "EMP-2026/0999",
      title: "Aquisição de reagentes laboratoriais",
      subtitle: "Laboratório Goiás Ltda",
      category: "Medicamentos e Insumos",
      statusLabel: "Pago",
      amountPlanned: 45000,
      amountExecuted: 45000,
      metadata: { cnpj: "12.345.678/0001-99" },
    });
    assert.equal(ok.success, true);

    const invalidDate = transparencyRecordInputSchema.safeParse({
      module: "despesas",
      exerciseYear: 2026,
      referenceDate: "01/12/2026",
      code: "EMP-2026/0999",
      title: "Aquisição de reagentes",
      category: "Geral",
      statusLabel: "Pago",
    });
    assert.equal(invalidDate.success, false);
  });

  it("valida notícia e município consorciado", () => {
    const newsOk = newsInputSchema.safeParse({
      title: "Mutirão de Cardiologia atende 400 pacientes no Sudoeste",
      summary: "Ação integrada entre os municípios consorciados reduziu a fila regional.",
      content: "O CONSUD GOIÁS realizou neste fim de semana mais uma etapa do mutirão regional de consultas cardiológicas.",
      category: "Saúde Regional",
    });
    assert.equal(newsOk.success, true);

    const muniBad = municipalityInputSchema.safeParse({
      name: "Quirinópolis",
      ibgeCode: "123", // inválido: precisa de 7 dígitos
      mayorName: "Prefeito(a)",
      ratificationLaw: "Lei 100/2026",
      population: 50000,
      annualRateio: 250000,
    });
    assert.equal(muniBad.success, false);
  });

  it("grava trilha de auditoria administrativa", async () => {
    await auditLog("usr-admin-consud", "Mariana Alencar", "test.action", "despesas", "id-123", {
      ok: true,
    });
    const logs = await listAuditLogs(10);
    assert.ok(logs.some((l) => l.action === "test.action" && l.entityId === "id-123"));
    const countRow = await db().prepare("SELECT COUNT(*) AS total FROM audit_logs").get();
    assert.ok(Number(countRow?.total ?? 0) >= 1);
  });
});
