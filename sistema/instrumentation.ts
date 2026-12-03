export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { ensureDemoSeedIfEmpty } = await import("./lib/auto-seed");
    await ensureDemoSeedIfEmpty().catch((error) => {
      console.error("[PortalConsud] Falha no auto-seed inicial:", error);
    });
  }
}
