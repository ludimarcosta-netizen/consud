import { requireRole } from "@/lib/auth";
import { listInstitutionalItems } from "@/lib/queries";
import { AdminInstitutionalManager } from "@/components/admin-institutional-manager";

export const dynamic = "force-dynamic";

export default async function AdminInstitucionalPage() {
  const [user, items] = await Promise.all([
    requireRole(["admin", "revisor"]),
    listInstitutionalItems(undefined, true),
  ]);

  return <AdminInstitutionalManager initialItems={items} userRole={user.role} />;
}
