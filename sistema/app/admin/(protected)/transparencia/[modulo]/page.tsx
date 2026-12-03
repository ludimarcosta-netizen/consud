import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { transparencyModuleSchema } from "@/lib/domain";
import { transparencyCatalog } from "@/lib/transparency-catalog";
import { queryTransparencyRecords } from "@/lib/queries";
import { AdminTransparencyManager } from "@/components/admin-transparency-manager";

export const dynamic = "force-dynamic";

export default async function AdminTransparenciaModulePage({
  params,
}: {
  params: Promise<{ modulo: string }>;
}) {
  const { modulo } = await params;
  const parsed = transparencyModuleSchema.safeParse(modulo);
  if (!parsed.success) notFound();

  const [user, data] = await Promise.all([
    requireUser(),
    queryTransparencyRecords({ module: parsed.data, includeUnpublished: true, limit: 200 }),
  ]);

  return (
    <AdminTransparencyManager
      config={transparencyCatalog[parsed.data]}
      initialItems={data.items}
      userRole={user.role}
    />
  );
}
