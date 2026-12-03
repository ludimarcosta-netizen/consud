import { requireRole } from "@/lib/auth";
import { listMunicipalities } from "@/lib/queries";
import { AdminMunicipalitiesManager } from "@/components/admin-municipalities-manager";

export const dynamic = "force-dynamic";

export default async function AdminMunicipiosPage() {
  const [user, items] = await Promise.all([
    requireRole(["admin", "revisor"]),
    listMunicipalities(true),
  ]);

  return <AdminMunicipalitiesManager initialItems={items} userRole={user.role} />;
}
