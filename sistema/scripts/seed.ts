import { closeDatabase } from "../lib/db";
import { runSeed } from "../lib/seed-data";

export { runSeed };

if (require.main === module) {
  runSeed()
    .then(async () => {
      console.log("Seed do Portal CONSUD GOIÁS concluído com sucesso.");
      await closeDatabase();
    })
    .catch(async (error) => {
      console.error("Erro ao executar seed:", error);
      await closeDatabase();
      process.exit(1);
    });
}
