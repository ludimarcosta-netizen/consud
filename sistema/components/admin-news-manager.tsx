"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Edit3, ExternalLink, Plus, Trash2 } from "lucide-react";
import type { NewsArticle } from "@/lib/queries";
import { publishStatusLabels, type PublishStatus, type UserRoleType } from "@/lib/domain";
import { formatDate } from "@/lib/format";

const imagePresets = [
  { label: "Assembleia em Chapadão do Céu (2026 - Foto real)", value: "/images/news-assembleia-chapadao-2026-real.jpg" },
  { label: "Central Farmacêutica / Pregão CBAF (2026)", value: "/images/news-pregao-cbaf-2026.jpg" },
  { label: "Sistema de Compras PNCP em Jataí (2026)", value: "/images/news-sistema-pncp-jatai-2026.jpg" },
  { label: "Equipamentos TI Sede Jataí (2026)", value: "/images/news-sede-informatica-jatai-2026.jpg" },
  { label: "Plenária Assembleia em Jataí (2026 - Foto real)", value: "/images/news-assembleia-jatai-2026-real.jpg" },
  { label: "Sede Administrativa Jataí (2025)", value: "/images/news-sede-jatai-2025.jpg" },
  { label: "Fundação CONSUD GOIÁS (2024 - Foto real)", value: "/images/news-fundacao-consud-2024-real.jpg" },
  { label: "Policlínica Regional (Fachada)", value: "/images/hero-policlinica.jpg" },
];

export function AdminNewsManager({
  initialItems,
  userRole,
}: {
  initialItems: NewsArticle[];
  userRole: UserRoleType;
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [editing, setEditing] = useState<NewsArticle | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Assembleia Geral");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("/images/news-assembleia-chapadao-2026-real.jpg");
  const [imageAlt, setImageAlt] = useState("Imagem institucional do CONSUD GOIÁS");
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState<PublishStatus>(userRole === "editor" ? "revisao" : "publicado");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  function openNew() {
    setEditing(null);
    setTitle("");
    setCategory("Assembleia Geral");
    setSummary("");
    setContent("");
    setImageUrl("/images/news-assembleia-chapadao-2026-real.jpg");
    setImageAlt("Imagem institucional do CONSUD GOIÁS");
    setFeatured(false);
    setStatus(userRole === "editor" ? "revisao" : "publicado");
    setError("");
    setFeedback("");
    setShowForm(true);
  }

  function openEdit(item: NewsArticle) {
    setEditing(item);
    setTitle(item.title);
    setCategory(item.category);
    setSummary(item.summary);
    setContent(item.content);
    setImageUrl(item.imageUrl || "/images/news-assembleia-chapadao-2026-real.jpg");
    setImageAlt(item.imageAlt || "Imagem institucional do CONSUD GOIÁS");
    setFeatured(item.featured);
    setStatus(item.status);
    setError("");
    setFeedback("");
    setShowForm(true);
  }

  async function reload() {
    const res = await fetch("/api/admin/noticias");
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
      const endpoint = editing ? `/api/admin/noticias/${editing.id}` : "/api/admin/noticias";
      const method = editing ? "PATCH" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          summary,
          content,
          imageUrl,
          imageAlt,
          featured,
          status,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erro ao salvar notícia.");
        return;
      }
      setShowForm(false);
      setFeedback(editing ? "Notícia atualizada com sucesso." : "Notícia cadastrada com sucesso.");
      await reload();
    } finally {
      setSaving(false);
    }
  }

  async function remove(item: NewsArticle) {
    if (!confirm(`Excluir a notícia "${item.title}"?`)) return;
    setError("");
    const res = await fetch(`/api/admin/noticias/${item.id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Não foi possível excluir.");
      return;
    }
    setFeedback("Notícia excluída.");
    await reload();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="m-0">Gestão de Notícias</h1>
          <p className="mt-1 mb-0 text-sm">
            {userRole === "editor"
              ? "Perfis Editor enviam matérias para revisão antes da publicação."
              : "Crie, edite, destaque e publique notícias no portal institucional."}
          </p>
        </div>
        <button type="button" className="button" onClick={openNew}>
          <Plus size={16} aria-hidden /> Nova Notícia
        </button>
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
            <h2 className="m-0">{editing ? "Editar notícia" : "Cadastrar notícia"}</h2>
            <button
              type="button"
              className="button secondary small"
              onClick={() => setShowForm(false)}
            >
              Cancelar
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="field">
              Título *
              <input
                type="text"
                required
                minLength={6}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>
            <label className="field">
              Categoria *
              <input
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </label>
          </div>

          <label className="field">
            Resumo *
            <textarea
              rows={2}
              required
              minLength={12}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </label>

          <label className="field">
            Conteúdo completo *
            <textarea
              rows={6}
              required
              minLength={30}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </label>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="field">
              Imagem ilustrativa
              <select value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}>
                {imagePresets.map((img) => (
                  <option key={img.value} value={img.value}>
                    {img.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Texto alternativo da imagem
              <input
                type="text"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
              />
            </label>
            <label className="field">
              Situação da publicação
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PublishStatus)}
              >
                <option value="rascunho">Rascunho</option>
                <option value="revisao">Em revisão</option>
                {userRole !== "editor" && <option value="publicado">Publicado</option>}
                <option value="arquivado">Arquivado</option>
              </select>
            </label>
          </div>

          <label className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            Exibir como destaque principal na página inicial
          </label>

          <div className="flex gap-3">
            <button type="submit" className="button" disabled={saving}>
              {saving ? "Salvando..." : "Salvar notícia"}
            </button>
          </div>
        </form>
      )}

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Título</th>
              <th>Categoria</th>
              <th>Status</th>
              <th>Data</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong className="block text-slate-900">{item.title}</strong>
                  {item.featured && <span className="badge mt-1">Destaque Home</span>}
                </td>
                <td>{item.category}</td>
                <td>
                  <span className="badge blue">
                    {publishStatusLabels[item.status] || item.status}
                  </span>
                </td>
                <td className="tabular">{formatDate(item.publishedAt || item.createdAt)}</td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="button secondary small"
                      onClick={() => openEdit(item)}
                    >
                      <Edit3 size={14} aria-hidden /> Editar
                    </button>
                    {item.status === "publicado" && (
                      <Link
                        href={`/noticias/${item.slug}`}
                        className="button secondary small"
                        target="_blank"
                      >
                        <ExternalLink size={14} aria-hidden /> Ver
                      </Link>
                    )}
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
