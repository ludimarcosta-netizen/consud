import AdminLoginForm from "@/components/admin-login-form";
import { siteLogoUrl } from "@/lib/site-logo";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  return <AdminLoginForm logoUrl={await siteLogoUrl()} />;
}
