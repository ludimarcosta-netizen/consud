import { db } from "./db";
import { runSeed } from "./seed-data";

let pendingSeed: Promise<void> | undefined;

export async function ensureDemoSeedIfEmpty() {
  if (process.env.AUTO_SEED_DEMO !== "true") return;
  if (pendingSeed) {
    await pendingSeed;
    return;
  }
  pendingSeed = (async () => {
    const row = await db().prepare("SELECT COUNT(*) AS total FROM users").get();
    if (Number(row?.total ?? 0) === 0) {
      await runSeed();
      console.info("[PortalConsud] Banco inicial populado automaticamente (AUTO_SEED_DEMO=true).");
    }
  })().finally(() => {
    pendingSeed = undefined;
  });
  await pendingSeed;
}
