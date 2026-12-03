"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Edit3, Plus, Trash2 } from "lucide-react";
import type { MunicipalityItem } from "@/lib/queries";
import type { UserRoleType } from "@/lib/domain";
import { formatCurrency, formatInteger } from "@/lib/format";

export function AdminMunicipalitiesManager({
  initialItems,
  userRole,
}: {
  initialItems: MunicipalityItem[];
  userRole: UserRoleType;
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<MunicipalityItem | null>(null);

  const [name, setName] = useState("");
  const [ibgeCode, setIbgeCode] = useState("");
  const [mayorName, setMayorName] = useState("");
  const [ratificationLaw, setRatificationLaw] = useState("");
  const [population, setPopulation] = useState("10000");
  const [annualRateio, setAnnualRateio] = useState("120000");
  const [status, setStatus] = useState<"ativo" | "em_adesao" | "inativo">("ativo");
  const [website, setWebsite] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  function openNew() {
    setEditing(null);
    setName("");
    setIbgeCode("5200000");
    setMayorName("");
    setRatificationLaw("");
    setPopulation("10000");
    setAnnualRateio("120000");
    setStatus("ativo");
    setWebsite("");
    setError("");
    setShowForm(true);
  }

  function openEdit(item: MunicipalityItem) {
    setEditing(item);
    setName(item.name);
    setIbgeCode(item.ibgeCode);
    setMayorName(item.mayorName);
    setRatificationLaw(item.ratificationLaw);
    setPopulation(String(item.population));
    setAnnualRateio(String(item.annualRateio));
    setStatus(item.status);
    setWebsite(item.website);
    setError("");
    setShowForm(true);
  }

  async function reload() {
    const res = await fetch("/api/admin/municipios");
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
      const url = editing ? `/api/admin/municipios/${editing.id}` : "/api/admin/municipios";
      const res = await fetch(url, {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          ibgeCode,
          mayorName,
          ratificationLaw,
          population: Number(population),
          annualRateio: Number(annualRateio),
          status,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erro ao salvar município.");
        return;
      }
      setShowForm(false);
      setFeedback("Dados do município salvos com sucesso.");
      await reload();
    } finally {
      setSaving(false);
    }
  }

  async function remove(item: MunicipalityItem) {
    if (!confirm(`Remover o município ${item.name}?`)) return;
    const res = await fetch(`/api/admin/municipios/${item.id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Erro ao remover.");
      return;
    }
    setFeedback("Município removido.");
    await reload();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="m-0">Municípios Consorciados</h1>
          <p className="mt-1 mb-0 text-sm">
            Gerencie entes consorciados, leis ratificadoras e valores pactuados no rateio anual.
          </p>
        </div>
        <button type="button" className="button" onClick={openNew}>
          <Plus size={16} aria-hidden /> Novo Município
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
            <h2 className="m-0">{editing ? `Editar ${editing.name}` : "Cadastrar Município"}</h2>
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
              Nome do município *
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="field">
              Código IBGE (7 dígitos) *
              <input
                type="text"
                required
                pattern="\d{7}"
                value={ibgeCode}
                onChange={(e) => setIbgeCode(e.target.value)}
              />
            </label>
            <label className="field">
              Situação
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as MunicipalityItem["status"])}
              >
                <option value="ativo">Consorciado Ativo</option>
                <option value="em_adesao">Em Adesão</option>
                <option value="inativo">Inativo</option>
              </select>
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="field">
              Representação / Prefeito(a) *
              <input
                type="text"
                required
                value={mayorName}
                onChange={(e) => setMayorName(e.target.value)}
              />
            </label>
            <label className="field">
              Lei Municipal Ratificadora *
              <input
                type="text"
                required
                value={ratificationLaw}
                onChange={(e) => setRatificationLaw(e.target.value)}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="field">
              População *
              <input
                type="number"
                required
                min={500}
                value={population}
                onChange={(e) => setPopulation(e.target.value)}
              />
            </label>
            <label className="field">
              Rateio Anual (R$) *
              <input
                type="number"
                step="0.01"
                required
                min={0}
                value={annualRateio}
                onChange={(e) => setAnnualRateio(e.target.value)}
              />
            </label>
            <label className="field">
              Site oficial (opcional)
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </label>
          </div>

          <button type="submit" className="button" disabled={saving}>
            {saving ? "Salvando..." : "Salvar município"}
          </button>
        </form>
      )}

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Município</th>
              <th>IBGE</th>
              <th>Lei Ratificadora</th>
              <th>População</th>
              <th>Rateio Anual</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong className="block text-slate-900">{item.name}</strong>
                  <small className="text-xs text-slate-600">{item.mayorName}</small>
                </td>
                <td className="tabular">{item.ibgeCode}</td>
                <td>{item.ratificationLaw}</td>
                <td className="tabular">{formatInteger(item.population)}</td>
                <td className="tabular font-semibold">{formatCurrency(item.annualRateio)}</td>
                <td>
                  <span className="badge">{item.status}</span>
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
