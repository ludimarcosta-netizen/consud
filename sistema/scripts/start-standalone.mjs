import { cpSync, existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");
const serverFile = path.join(standalone, "server.js");

if (!existsSync(serverFile)) {
  console.error("Build standalone não encontrado. Execute `npm run build` antes de iniciar.");
  process.exit(1);
}

cpSync(path.join(root, ".next", "static"), path.join(standalone, ".next", "static"), {
  recursive: true,
});
cpSync(path.join(root, "public"), path.join(standalone, "public"), { recursive: true });

await import(pathToFileURL(serverFile).href);
