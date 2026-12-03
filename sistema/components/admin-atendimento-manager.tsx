"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MessageSquare } from "lucide-react";
import type { ServiceRequestItem } from "@/lib/queries";
import { requestStatusLabels, type RequestStatus } from "@/lib/domain";
import { formatDate, formatDateTime } from "@/lib/format";

export function AdminAtendimentoManager({
  initialItems,
}: {
  initialItems: ServiceRequestItem[];
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [selected, setSelected] = useState<ServiceRequestItem | null>(initialItems[0] || null);
  const [status, setStatus] = useState<RequestStatus>(initialItems[0]?.status || "em_analise");
  const [responseText, setResponseText] = useState(initialItems[0]?.responseText || "");
  const [filterChannel, setFilterChannel] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  function selectItem(item: ServiceRequestItem) {
    setSelected(item);
    setStatus(item.status);
    setResponseText(item.responseText);
    setFeedback("");
    setError("");
  }

  async function saveResponse(event: React.FormEvent) {
    event.preventDefault();
    if (!selected) return;
    setSaving(true);
    setError("");
    setFeedback("");
    try {
      const res = await fetch(`/api/admin/atendimento/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, responseText }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erro ao atualizar protocolo.");
        return;
      }
      const listRes = await fetch("/api/admin/atendimento");
      if (listRes.ok) {
        const listData = await listRes.json();
        setItems(listData.items);
        const updated = listData.items.find((i: ServiceRequestItem) => i.id === selected.id);
        if (updated) selectItem(updated);
      }
      setFeedback("Atendimento atualizado e registrado na auditoria.");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  const filtered = filterChannel ? items.filter((i) => i.channel === filterChannel) : items;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="m-0">Atendimento — e-SIC e Ouvidoria</h1>
          <p className="mt-1 mb-0 text-sm">
            Responda pedidos da Lei de Acesso à Informação e manifestações com controle de prazos.
          </p>
        </div>
        <select
          value={filterChannel}
          onChange={(e) => setFilterChannel(e.target.value)}
          className="w-auto min-w-[200px]"
          aria-label="Filtrar por canal"
        >
          <option value="">Todos os canais</option>
          <option value="esic">Somente e-SIC</option>
          <option value="ouvidoria">Somente Ouvidoria</option>
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Protocolo / Canal</th>
                <th>Assunto</th>
                <th>Prazo</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => selectItem(item)}
                  className={`cursor-pointer ${
                    selected?.id === item.id ? "bg-emerald-50" : ""
                  }`}
                >
                  <td>
                    <strong className="tabular block text-slate-900">{item.protocol}</strong>
                    <small className="text-xs uppercase text-sky-800">
                      {item.channel} · {item.manifestationType}
                    </small>
                  </td>
                  <td>
                    <strong className="block text-sm text-slate-900">{item.subject}</strong>
                    <small className="text-xs text-slate-600">
                      {item.anonymous ? "Manifestante anônimo" : item.requesterName} (
                      {item.municipality || "Regional"})
                    </small>
                  </td>
                  <td className="tabular whitespace-nowrap text-xs">{formatDate(item.dueDate)}</td>
                  <td>
                    <span className="badge">{requestStatusLabels[item.status] || item.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          {selected ? (
            <form onSubmit={saveResponse} className="admin-card space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <span className="eyebrow">
                    {selected.channel.toUpperCase()} · {selected.manifestationType}
                  </span>
                  <h2 className="m-0">{selected.protocol}</h2>
                </div>
                <span className="tabular text-xs text-slate-500">
                  Cód.: {selected.trackingCode}
                </span>
              </div>

              {feedback && <div className="success-box">{feedback}</div>}
              {error && (
                <div className="error-box" role="alert">
                  {error}
                </div>
              )}

              <div className="rounded-lg bg-slate-50 p-3 text-sm">
                <strong className="block text-slate-900">{selected.subject}</strong>
                <p className="mt-1 mb-2 whitespace-pre-wrap text-slate-700">
                  {selected.description}
                </p>
                <small className="text-xs text-slate-500">
                  Aberto em {formatDateTime(selected.createdAt)} ·{" "}
                  {selected.anonymous
                    ? "Sigilo / Anônimo"
                    : `${selected.requesterName} (${selected.requesterEmail})`}
                </small>
              </div>

              <label className="field">
                Situação do protocolo
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as RequestStatus)}
                >
                  <option value="aberto">Aberto</option>
                  <option value="em_analise">Em análise</option>
                  <option value="prorrogado">Prorrogado (+10 dias)</option>
                  <option value="respondido">Respondido</option>
                  <option value="encerrado">Encerrado</option>
                </select>
              </label>

              <label className="field">
                Resposta oficial ao cidadão
                <textarea
                  rows={5}
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  placeholder="Informe a resposta conclusiva ou encaminhamento..."
                />
              </label>

              <button type="submit" className="button" disabled={saving}>
                <MessageSquare size={16} aria-hidden />
                {saving ? "Salvando..." : "Salvar resposta e atualizar status"}
              </button>
            </form>
          ) : (
            <div className="admin-card">Selecione um protocolo para visualizar.</div>
          )}
        </div>
      </div>
    </div>
  );
}
