"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  FileSpreadsheet,
  History,
  Landmark,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Newspaper,
  Search,
  Users,
} from "lucide-react";
import { ConsudBrand } from "./header";
import type { UserRoleType } from "@/lib/domain";

const navItems: Array<{
  href: string;
  label: string;
  roles: readonly UserRoleType[];
  icon: typeof LayoutDashboard;
}> = [
  { href: "/admin", label: "Visão Geral", roles: ["admin", "revisor", "editor"], icon: LayoutDashboard },
  { href: "/admin/transparencia", label: "Transparência (12)", roles: ["admin", "revisor", "editor"], icon: FileSpreadsheet },
  { href: "/admin/noticias", label: "Notícias", roles: ["admin", "revisor", "editor"], icon: Newspaper },
  { href: "/admin/atendimento", label: "e-SIC e Ouvidoria", roles: ["admin", "revisor", "editor"], icon: MessageCircle },
  { href: "/admin/municipios", label: "Municípios", roles: ["admin", "revisor"], icon: Building2 },
  { href: "/admin/institucional", label: "Estrutura / LGPD / FAQ", roles: ["admin", "revisor"], icon: Landmark },
  { href: "/admin/conferencia", label: "Conferência PNTP", roles: ["admin", "revisor", "editor"], icon: ClipboardCheck },
  { href: "/admin/usuarios", label: "Usuários", roles: ["admin"], icon: Users },
  { href: "/admin/auditoria", label: "Auditoria", roles: ["admin", "revisor"], icon: History },
];

export function AdminNav({
  user,
}: {
  user: { name: string; email: string; role: UserRoleType; roleLabel: string };
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [filter, setFilter] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const visibleItems = navItems.filter((item) => item.roles.includes(user.role));
  const quickMatch = filter.trim()
    ? visibleItems.filter((i) => i.label.toLowerCase().includes(filter.trim().toLowerCase()))
    : [];

  async function logout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className="admin-header">
      <div className="admin-topbar">
        <ConsudBrand compact admin />
        <span className="admin-topbar-title">Painel de Gestão</span>

        <div className="admin-search-wrap">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Ir para área..."
            aria-label="Filtrar áreas do painel"
          />
          {quickMatch.length > 0 && (
            <div className="absolute top-11 left-0 right-0 z-40 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
              {quickMatch.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setFilter("")}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-emerald-50"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link href="/" className="admin-public-link">
          Ver portal público <ArrowUpRight size={15} aria-hidden />
        </Link>

        <div className="flex items-center gap-3 border-l border-slate-200 pl-3">
          <div className="hidden text-right sm:block">
            <strong className="block text-xs text-slate-900">{user.name}</strong>
            <small className="block text-xs text-slate-500">{user.roleLabel}</small>
          </div>
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            className="button secondary small"
            title="Sair do painel"
          >
            <LogOut size={15} aria-hidden />
            <span className="hidden sm:inline">Sair</span>
          </button>
        </div>
      </div>

      <nav className="admin-area-nav" aria-label="Áreas administrativas">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}>
              <Icon size={16} aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
