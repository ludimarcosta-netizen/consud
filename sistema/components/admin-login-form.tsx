"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LogIn, Search } from "lucide-react";

export default function AdminLoginForm({ logoUrl }: { logoUrl: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Não foi possível entrar.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Falha de conexão ao autenticar.");
    } finally {
      setLoading(false);
    }
  }

  function fillDemo(demoEmail: string) {
    setEmail(demoEmail);
    setPassword("Consud@2026!");
    setError("");
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <Image unoptimized
          src={logoUrl}
          alt="CONSUD GOIÁS"
          width={168}
          height={54}
          className="brand-logo mb-4"
        />
        <span className="eyebrow">PAINEL ADMINISTRATIVO</span>
        <h1 className="text-2xl">Acesso da Equipe</h1>
        <p className="text-sm">
          Entre com sua conta institucional para gerenciar transparência, notícias, municípios,
          e-SIC e Ouvidoria.
        </p>

        {error && (
          <div className="error-box" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">
          <label className="field">
            E-mail institucional
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nome@consud.go.gov.br"
            />
          </label>
          <label className="field">
            Senha
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Sua senha"
            />
          </label>
          <button type="submit" className="button full" disabled={loading}>
            <LogIn size={17} aria-hidden />
            {loading ? "Entrando..." : "Entrar no painel"}
          </button>
        </form>

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          <strong className="mb-2 block text-slate-800">
            Contas de demonstração (ambiente protótipo):
          </strong>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="button secondary small"
              onClick={() => fillDemo("admin@consud.go.gov.br")}
            >
              Admin
            </button>
            <button
              type="button"
              className="button secondary small"
              onClick={() => fillDemo("revisor@consud.go.gov.br")}
            >
              Revisor
            </button>
            <button
              type="button"
              className="button secondary small"
              onClick={() => fillDemo("editor@consud.go.gov.br")}
            >
              Editor
            </button>
          </div>
          <small className="mt-2 block text-slate-600">
            Senha padrão de demonstração: <code>Consud@2026!</code>
          </small>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-sm">
          <Link href="/" className="text-link">
            <ArrowLeft size={15} aria-hidden /> Voltar ao portal público
          </Link>
          <Link href="/transparencia" className="text-link">
            <Search size={15} aria-hidden /> Transparência
          </Link>
        </div>
      </div>
    </div>
  );
}
