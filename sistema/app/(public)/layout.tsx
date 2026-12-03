import { Header, Footer } from "@/components/header";

import { siteLogoUrl } from "@/lib/site-logo";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const logoUrl = await siteLogoUrl();
  return (
    <div className="public-portal">
      <Header logoUrl={logoUrl} />
      {children}
      <Footer logoUrl={logoUrl} />
    </div>
  );
}
