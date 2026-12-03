import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { roleLabels } from "@/lib/domain";
import { AdminNav } from "@/components/admin-nav";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await currentUser();
  if (!user) redirect("/admin/login");

  return (
    <div className="admin-shell">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <AdminNav
        user={{
          name: user.name,
          email: user.email,
          role: user.role,
          roleLabel: roleLabels[user.role],
        }}
      />
      <main id="conteudo" className="admin-content">
        {children}
      </main>
    </div>
  );
}
