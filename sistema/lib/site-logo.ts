import { db } from "./db";
import { AppError } from "./errors";

export const defaultLogo = "/brand/logo-consud.svg";
export const maxLogoBytes = 1024 * 1024;

export async function siteLogoUrl() {
  const logo = await db().prepare("SELECT revision FROM site_logo WHERE id = 1").get();
  return logo ? `/api/logo?v=${logo.revision}` : defaultLogo;
}

export function logoMimeType(bytes: Buffer) {
  if (bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))) return "image/png";
  if (bytes.subarray(0, 3).equals(Buffer.from("ffd8ff", "hex"))) return "image/jpeg";
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") {
    return "image/webp";
  }
  throw new AppError(400, "Selecione um logo PNG, JPEG ou WebP.");
}
