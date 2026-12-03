"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Shield } from "lucide-react";
import { roleLabels, type UserRoleType } from "@/lib/domain";
import { formatDate } from "@/lib/format";

type StaffItem = {
  id: string;
  name: string;
  email: string;
  role: UserRoleType;
  active: boolean;
  createdAt: string;
};

export function AdminUsersManager({
  initialItems,
  currentUserId,
}: {
  initialItems: StaffItem[];
  currentUserId: string;
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRoleType>("editor");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  async function reload() {
    const res = await fetch("/api/admin/usuarios");
    if (res.ok) {
      const data = await res.json();
      setItems(data.items);
    }
    router.refresh();
  }

  async function createUser(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setFeedback("");
    try {
      const res = await fetch("/api/admin/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role, active: true }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erro ao criar usuário.");
        return;
      }
      setShowForm(false);
      setName("");
      setEmail("");
      setPassword("");
      setFeedback("Usuário cadastrado com sucesso.");
      await reload();
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(item: StaffItem) {
    setError("");
    const res = await fetch(`/api/admin/usuarios/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !item.active }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Não foi possível atualizar.");
      return;
    }
    setFeedback("Situação do usuário atualizada.");
    await reload();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="m-0">Usuários e Perfis de Acesso (RBAC)</h1>
          <p className="mt-1 mb-0 text-sm">
            Controle quem pode editar, revisar, publicar ou administrar o portal.
          </p>
        </div>
        <button type="button" className="button" onClick={() => setShowForm((v) => !v)}>
          <Plus size={16} aria-hidden /> Novo Usuário
        </button>
      </div>

      {feedback && <div className="success-box">{feedback}</div>}
      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}

      {showForm && (
        <form onSubmit={createUser} className="admin-card space-y-4">
          <h2 className="m-0">Cadastrar Conta de Servidor</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="field">
              Nome completo *
              <input
                type="text"
                required
                minLength={3}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="field">
              E-mail institucional *
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="field">
              Senha (mín. 8 caracteres) *
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <label className="field">
              Perfil
              <select value={role} onChange={(e) => setRole(e.target.value as UserRoleType)}>
                <option value="editor">Editor (envia para revisão)</option>
                <option value="revisor">Revisor (publica e responde)</option>
                <option value="admin">Administrador (acesso total)</option>
              </select>
            </label>
          </div>
          <button type="submit" className="button" disabled={saving}>
            {saving ? "Salvando..." : "Criar usuário"}
          </button>
        </form>
      )}

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nome / E-mail</th>
              <th>Perfil</th>
              <th>Situação</th>
              <th>Criado em</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong className="block text-slate-900">{item.name}</strong>
                  <small className="text-xs text-slate-600">{item.email}</small>
                </td>
                <td>
                  <span className="badge blue">
                    <Shield size={12} aria-hidden /> {roleLabels[item.role]}
                  </span>
                </td>
                <td>
                  <span className={`badge ${item.active ? "" : "danger"}`}>
                    {item.active ? "Ativo" : "Desativado"}
                  </span>
                </td>
                <td className="tabular">{formatDate(item.createdAt)}</td>
                <td>
                  {item.id !== currentUserId ? (
                    <button
                      type="button"
                      className="button secondary small"
                      onClick={() => toggleActive(item)}
                    >
                      {item.active ? "Desativar" : "Reativar"}
                    </button>
                  ) : (
                    <span className="text-xs text-slate-500">Sessão atual</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
