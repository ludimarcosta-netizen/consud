"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Edit3, ExternalLink, Plus, Trash2 } from "lucide-react";
import type { TransparencyRecord } from "@/lib/queries";
import type { TransparencyModuleConfig } from "@/lib/transparency-catalog";
import { publishStatusLabels, type PublishStatus, type UserRoleType } from "@/lib/domain";
import { formatCurrency, formatDate } from "@/lib/format";

export function AdminTransparencyManager({
  config,
  initialItems,
  userRole,
}: {
  config: TransparencyModuleConfig;
  initialItems: TransparencyRecord[];
  userRole: UserRoleType;
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<TransparencyRecord | null>(null);

  const [exerciseYear, setExerciseYear] = useState("2026");
  const [referenceDate, setReferenceDate] = useState("2026-12-01");
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState(config.categories[0] || "Geral");
  const [statusLabel, setStatusLabel] = useState(config.statuses[0] || "Publicado");
  const [amountPlanned, setAmountPlanned] = useState("0");
  const [amountExecuted, setAmountExecuted] = useState("0");
  const [metadata, setMetadata] = useState<Record<string, string>>({});
  const [publishStatus, setPublishStatus] = useState<PublishStatus>(
    userRole === "editor" ? "revisao" : "publicado",
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  function openNew() {
    setEditing(null);
    setExerciseYear("2026");
    setReferenceDate("2026-12-01");
    setCode("");
    setTitle("");
    setSubtitle("");
    setCategory(config.categories[0] || "Geral");
    setStatusLabel(config.statuses[0] || "Publicado");
    setAmountPlanned("0");
    setAmountExecuted("0");
    setMetadata({});
    setPublishStatus(userRole === "editor" ? "revisao" : "publicado");
    setError("");
    setFeedback("");
    setShowForm(true);
  }

  function openEdit(item: TransparencyRecord) {
    setEditing(item);
    setExerciseYear(String(item.exerciseYear));
    setReferenceDate(item.referenceDate);
    setCode(item.code);
    setTitle(item.title);
    setSubtitle(item.subtitle);
    setCategory(item.category);
    setStatusLabel(item.statusLabel);
    setAmountPlanned(String(item.amountPlanned));
    setAmountExecuted(String(item.amountExecuted));
    setMetadata(item.metadata);
    setPublishStatus(item.publishStatus);
    setError("");
    setFeedback("");
    setShowForm(true);
  }

  async function reload() {
    const res = await fetch(`/api/admin/transparencia/${config.slug}`);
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
      const url = editing
        ? `/api/admin/transparencia/${config.slug}/${editing.id}`
        : `/api/admin/transparencia/${config.slug}`;
      const method = editing ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseYear: Number(exerciseYear),
          referenceDate,
          code,
          title,
          subtitle,
          category,
          statusLabel,
          amountPlanned: Number(amountPlanned) || 0,
          amountExecuted: Number(amountExecuted) || 0,
          metadata,
          publishStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erro ao salvar registro.");
        return;
      }
      setShowForm(false);
      setFeedback(editing ? "Registro atualizado com sucesso." : "Registro incluído com sucesso.");
      await reload();
    } finally {
      setSaving(false);
    }
  }

  async function remove(item: TransparencyRecord) {
    if (!confirm(`Excluir o registro ${item.code}?`)) return;
    const res = await fetch(`/api/admin/transparencia/${config.slug}/${item.id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Não foi possível excluir.");
      return;
    }
    setFeedback("Registro removido.");
    await reload();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin/transparencia" className="text-link mb-2 text-xs">
            <ArrowLeft size={14} aria-hidden /> Voltar aos 12 módulos
          </Link>
          <h1 className="m-0">{config.label}</h1>
          <p className="mt-1 mb-0 text-sm">{config.legalBasis}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/transparencia/${config.slug}`} target="_blank" className="button secondary">
            <ExternalLink size={15} aria-hidden /> Ver no Portal Público
          </Link>
          <button type="button" className="button" onClick={openNew}>
            <Plus size={16} aria-hidden /> Novo Registro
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
            <h2 className="m-0">{editing ? `Editar ${editing.code}` : "Novo Lançamento"}</h2>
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
              Exercício *
              <input
                type="number"
                min={2015}
                max={2035}
                required
                value={exerciseYear}
                onChange={(e) => setExerciseYear(e.target.value)}
              />
            </label>
            <label className="field">
              Data de referência *
              <input
                type="date"
                required
                value={referenceDate}
                onChange={(e) => setReferenceDate(e.target.value)}
              />
            </label>
            <label className="field">
              {config.codeLabel} *
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="field">
              {config.titleLabel} *
              <input
                type="text"
                required
                minLength={4}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>
            <label className="field">
              {config.subtitleLabel}
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <label className="field">
              {config.categoryLabel} *
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {config.categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Situação *
              <select value={statusLabel} onChange={(e) => setStatusLabel(e.target.value)}>
                {config.statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              {config.plannedLabel === "—" ? "Valor Ref. (opcional)" : config.plannedLabel}
              <input
                type="number"
                step="0.01"
                min={0}
                value={amountPlanned}
                onChange={(e) => setAmountPlanned(e.target.value)}
              />
            </label>
            <label className="field">
              {config.executedLabel === "—" ? "Valor Exec. (opcional)" : config.executedLabel}
              <input
                type="number"
                step="0.01"
                min={0}
                value={amountExecuted}
                onChange={(e) => setAmountExecuted(e.target.value)}
              />
            </label>
            <label className="field">
              Publicação
              <select
                value={publishStatus}
                onChange={(e) => setPublishStatus(e.target.value as PublishStatus)}
              >
                <option value="rascunho">Rascunho</option>
                <option value="revisao">Em revisão</option>
                {userRole !== "editor" && <option value="publicado">Publicado</option>}
                <option value="arquivado">Arquivado</option>
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(config.metadataLabels).map(([key, label]) => (
              <label key={key} className="field">
                {label}
                <input
                  type="text"
                  value={metadata[key] || ""}
                  onChange={(e) => setMetadata((prev) => ({ ...prev, [key]: e.target.value }))}
                />
              </label>
            ))}
          </div>

          <button type="submit" className="button" disabled={saving}>
            {saving ? "Salvando..." : "Salvar registro"}
          </button>
        </form>
      )}

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Exercício / Data</th>
              <th>{config.codeLabel}</th>
              <th>{config.titleLabel}</th>
              <th>Valores</th>
              <th>Publicação</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className="tabular whitespace-nowrap">
                  <strong>{item.exerciseYear}</strong>
                  <small className="block text-xs text-slate-500">
                    {formatDate(item.referenceDate)}
                  </small>
                </td>
                <td className="tabular font-semibold">{item.code}</td>
                <td>
                  <strong className="block text-slate-900">{item.title}</strong>
                  <small className="text-xs text-slate-600">{item.subtitle}</small>
                </td>
                <td className="tabular whitespace-nowrap text-xs">
                  <div>Prev.: {formatCurrency(item.amountPlanned)}</div>
                  <div className="font-bold text-emerald-900">
                    Exec.: {formatCurrency(item.amountExecuted)}
                  </div>
                </td>
                <td>
                  <span className="badge blue">
                    {publishStatusLabels[item.publishStatus] || item.publishStatus}
                  </span>
                </td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="button secondary small"
                      onClick={() => openEdit(item)}
                    >
                      <Edit3 size={14} aria-hidden /> Editar
                    </button>
                    {userRole !== "editor" && (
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
