import { AdminLogoForm } from "@/components/admin-logo-form";
import { currentUser } from "@/lib/auth";
import { siteLogoUrl } from "@/lib/site-logo";
import { redirect } from "next/navigation";

export default async function SiteSettingsPage() {
  const user = await currentUser();
  if (user?.role !== "admin") redirect("/admin");
  return (
    <>
      <h1>Configuração do site</h1>
      <AdminLogoForm initialLogoUrl={await siteLogoUrl()} />
    </>
  );
}
