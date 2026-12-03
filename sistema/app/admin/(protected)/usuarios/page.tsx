import { requireRole } from "@/lib/auth";
import { listStaffUsers } from "@/lib/queries";
import { AdminUsersManager } from "@/components/admin-users-manager";

export const dynamic = "force-dynamic";

export default async function AdminUsuariosPage() {
  const [user, items] = await Promise.all([requireRole(["admin"]), listStaffUsers()]);
  return <AdminUsersManager initialItems={items} currentUserId={user.id} />;
}
