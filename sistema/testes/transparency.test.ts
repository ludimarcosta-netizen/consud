import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const tempDir = mkdtempSync(path.join(os.tmpdir(), "consud-transp-"));
process.env.SQLITE_PATH = path.join(tempDir, "test.db");

import { closeDatabase } from "../lib/db";
import { runSeed } from "../scripts/seed";
import { queryTransparencyRecords } from "../lib/queries";
import { runPntpAudit } from "../lib/pntp-audit";
import { buildCsv } from "../lib/export";
import { transparencyModuleKeys } from "../lib/domain";

describe("Portal da Transparência, PNTP e exportação CSV", () => {
  before(async () => {
    await runSeed();
  });

  after(async () => {
    await closeDatabase();
    rmSync(tempDir, { recursive: true, force: true });
  });

  it("possui registros publicados em todos os 12 módulos obrigatórios", async () => {
    for (const mod of transparencyModuleKeys) {
      const res = await queryTransparencyRecords({ module: mod });
      assert.ok(res.total > 0, `Módulo ${mod} deveria conter registros seedados`);
    }
  });

  it("filtra corretamente por exercício e termo textual", async () => {
    const res2026 = await queryTransparencyRecords({ module: "rateio", year: 2026 });
    assert.ok(res2026.items.length >= 4);
    assert.ok(res2026.items.every((item) => item.exerciseYear === 2026));

    const resChapadao = await queryTransparencyRecords({
      module: "rateio",
      q: "Chapadão do Céu",
    });
    assert.ok(resChapadao.items.length >= 1);
    assert.ok(resChapadao.items.some((i) => i.subtitle.includes("Chapadão do Céu")));
  });

  it("calcula matriz PNTP com 100% dos critérios essenciais e selo Diamante", async () => {
    const audit = await runPntpAudit();
    assert.equal(audit.essentialCompliant, audit.essentialTotal);
    assert.equal(audit.overallPercent, 100);
    assert.equal(audit.sealEstimate, "Diamante");
  });

  it("protege células CSV contra CSV Formula Injection", () => {
    const csv = buildCsv(
      ["Código", "Objeto"],
      [
        ["=1+1", "+cmd|' /C calc'!A0"],
        ["EMP-01", "Compra \"segura\""],
      ],
    );
    assert.ok(csv.startsWith("\uFEFF"));
    assert.ok(csv.includes("\"'=1+1\""));
    assert.ok(csv.includes("\"'+cmd|' /C calc'!A0\""));
    assert.ok(csv.includes("\"Compra \"\"segura\"\"\""));
  });
});
