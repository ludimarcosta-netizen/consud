import { requireUser } from "@/lib/auth";
import { listNewsArticles } from "@/lib/queries";
import { AdminNewsManager } from "@/components/admin-news-manager";

export const dynamic = "force-dynamic";

export default async function AdminNoticiasPage() {
  const [user, news] = await Promise.all([
    requireUser(),
    listNewsArticles({ includeUnpublished: true, limit: 100 }),
  ]);

  return <AdminNewsManager initialItems={news.items} userRole={user.role} />;
}
