"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Edit3, Plus, Trash2 } from "lucide-react";
import type { InstitutionalItem } from "@/lib/queries";
import type { UserRoleType } from "@/lib/domain";

export function AdminInstitutionalManager({
  initialItems,
  userRole,
}: {
  initialItems: InstitutionalItem[];
  userRole: UserRoleType;
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [filterSection, setFilterSection] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<InstitutionalItem | null>(null);

  const [section, setSection] = useState<"estrutura" | "lgpd" | "faq">("estrutura");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [content, setContent] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactRole, setContactRole] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [address, setAddress] = useState("");
  const [schedule, setSchedule] = useState("");
  const [sortOrder, setSortOrder] = useState("1");
  const [active, setActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  function openNew() {
    setEditing(null);
    setSection("estrutura");
    setTitle("");
    setSubtitle("");
    setContent("");
    setContactName("");
    setContactRole("");
    setContactEmail("");
    setContactPhone("");
    setAddress("");
    setSchedule("");
    setSortOrder("1");
    setActive(true);
    setError("");
    setShowForm(true);
  }

  function openEdit(item: InstitutionalItem) {
    setEditing(item);
    setSection(item.section);
    setTitle(item.title);
    setSubtitle(item.subtitle);
    setContent(item.content);
    setContactName(item.contactName);
    setContactRole(item.contactRole);
    setContactEmail(item.contactEmail);
    setContactPhone(item.contactPhone);
    setAddress(item.address);
    setSchedule(item.schedule);
    setSortOrder(String(item.sortOrder));
    setActive(item.active);
    setError("");
    setShowForm(true);
  }

  async function reload() {
    const res = await fetch("/api/admin/institucional");
    if (res.ok) {
      const data = await res.json();
      setItems(data.items);
    }
    router.refresh();
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setFeedback("");
    try {
      const url = editing ? `/api/admin/institucional/${editing.id}` : "/api/admin/institucional";
      const res = await fetch(url, {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section,
          title,
          subtitle,
          content,
          contactName,
          contactRole,
          contactEmail,
          contactPhone,
          address,
          schedule,
          sortOrder: Number(sortOrder) || 0,
          active,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erro ao salvar item.");
        return;
      }
      setShowForm(false);
      setFeedback("Item institucional salvo com sucesso.");
      await reload();
    } finally {
      setSaving(false);
    }
  }

  async function remove(item: InstitutionalItem) {
    if (!confirm(`Excluir "${item.title}"?`)) return;
    const res = await fetch(`/api/admin/institucional/${item.id}`, { method: "DELETE" });
    if (res.ok) {
      setFeedback("Item excluído.");
      await reload();
    }
  }

  const visible = filterSection ? items.filter((i) => i.section === filterSection) : items;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="m-0">Estrutura Organizacional, LGPD e FAQ</h1>
          <p className="mt-1 mb-0 text-sm">
            Mantenha atualizados os órgãos internos, Encarregado de Dados (DPO) e Perguntas
            Frequentes.
          </p>
        </div>
        <div className="flex gap-2">
          <select
            value={filterSection}
            onChange={(e) => setFilterSection(e.target.value)}
            className="w-auto"
          >
            <option value="">Todas as seções</option>
            <option value="estrutura">Estrutura / Quem é Quem</option>
            <option value="lgpd">LGPD / DPO</option>
            <option value="faq">Perguntas Frequentes</option>
          </select>
          <button type="button" className="button" onClick={openNew}>
            <Plus size={16} aria-hidden /> Novo Item
          </button>
        </div>
      </div>

      {feedback && <div className="success-box">{feedback}</div>}
      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}

      {showForm && (
        <form onSubmit={save} className="admin-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="m-0">{editing ? "Editar item" : "Novo item institucional"}</h2>
            <button
              type="button"
              className="button secondary small"
              onClick={() => setShowForm(false)}
            >
              Cancelar
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="field">
              Seção
              <select
                value={section}
                onChange={(e) => setSection(e.target.value as InstitutionalItem["section"])}
              >
                <option value="estrutura">Estrutura / Quem é Quem</option>
                <option value="lgpd">LGPD / DPO</option>
                <option value="faq">Perguntas Frequentes (FAQ)</option>
              </select>
            </label>
            <label className="field">
              Título / Pergunta *
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>
            <label className="field">
              Subtítulo / Categoria
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
              />
            </label>
          </div>

          <label className="field">
            Descrição / Resposta *
            <textarea
              rows={4}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="field">
              Responsável / DPO
              <input
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
              />
            </label>
            <label className="field">
              Cargo
              <input
                type="text"
                value={contactRole}
                onChange={(e) => setContactRole(e.target.value)}
              />
            </label>
            <label className="field">
              E-mail
              <input
                type="text"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
              />
            </label>
            <label className="field">
              Telefone
              <input
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="field">
              Endereço
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </label>
            <label className="field">
              Horário de atendimento
              <input
                type="text"
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
              />
            </label>
            <label className="field">
              Ordem
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              />
            </label>
          </div>

          <label className="flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
            Ativo no portal público
          </label>

          <button type="submit" className="button" disabled={saving}>
            {saving ? "Salvando..." : "Salvar item"}
          </button>
        </form>
      )}

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Seção</th>
              <th>Título</th>
              <th>Responsável</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item.id}>
                <td>
                  <span className="badge blue uppercase">{item.section}</span>
                </td>
                <td>
                  <strong className="block text-slate-900">{item.title}</strong>
                  <small className="text-xs text-slate-600">{item.subtitle}</small>
                </td>
                <td className="text-xs">
                  <div>{item.contactName || "—"}</div>
                  <div className="text-slate-500">{item.contactEmail}</div>
                </td>
                <td>
                  <span className={`badge ${item.active ? "" : "neutral"}`}>
                    {item.active ? "Ativo" : "Inativo"}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="button secondary small"
                      onClick={() => openEdit(item)}
                    >
                      <Edit3 size={14} aria-hidden /> Editar
                    </button>
                    {userRole === "admin" && (
                      <button
                        type="button"
                        className="button danger small"
                        onClick={() => remove(item)}
                      >
                        <Trash2 size={14} aria-hidden /> Excluir
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
