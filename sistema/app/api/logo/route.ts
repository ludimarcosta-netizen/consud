import { db } from "@/lib/db";
import { defaultLogo } from "@/lib/site-logo";

export const dynamic = "force-dynamic";

export async function GET() {
  const logo = await db().prepare("SELECT mime_type, content FROM site_logo WHERE id = 1").get();
  const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  if (!logo) {
    return new Response(null, {
      status: 307,
      headers: { ...headers, Location: defaultLogo },
    });
  }
  return new Response(Uint8Array.from(logo.content as Uint8Array), {
    headers: { ...headers, "Content-Type": String(logo.mime_type) },
  });
}
