import { Header, Footer } from "@/components/header";

export const dynamic = "force-dynamic";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="public-portal">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
