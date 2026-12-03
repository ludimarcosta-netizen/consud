import { requireUser } from "@/lib/auth";
import { listServiceRequests } from "@/lib/queries";
import { AdminAtendimentoManager } from "@/components/admin-atendimento-manager";

export const dynamic = "force-dynamic";

export default async function AdminAtendimentoPage() {
  await requireUser();
  const items = await listServiceRequests({ limit: 200 });
  return <AdminAtendimentoManager initialItems={items} />;
}
