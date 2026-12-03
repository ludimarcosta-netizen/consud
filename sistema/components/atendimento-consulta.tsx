"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { requestStatusLabels, type RequestStatus } from "@/lib/domain";
import { formatDate, formatDateTime } from "@/lib/format";

type LookupResult = {
  protocol: string;
  channel: string;
  manifestationType: string;
  municipality: string;
  subject: string;
  description: string;
  status: RequestStatus;
  dueDate: string;
  responseText: string;
  respondedBy: string;
  respondedAt: string | null;
  createdAt: string;
};

export function AtendimentoConsulta() {
  const [protocol, setProtocol] = useState("");
  const [trackingCode, setTrackingCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<LookupResult | null>(null);

  async function handleLookup(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const response = await fetch("/api/atendimento/consulta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ protocol, trackingCode }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Não foi possível consultar o protocolo.");
        return;
      }
      setResult(data);
    } catch {
      setError("Erro de conexão ao consultar protocolo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form className="admin-card grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end" onSubmit={handleLookup}>
        <label className="field">
          Número do protocolo
          <input
            type="text"
            required
            value={protocol}
            onChange={(e) => setProtocol(e.target.value)}
            placeholder="Ex.: CONSUD-2026-0001"
          />
        </label>
        <label className="field">
          Código de acompanhamento
          <input
            type="text"
            required
            value={trackingCode}
            onChange={(e) => setTrackingCode(e.target.value)}
            placeholder="Ex.: 849201"
          />
        </label>
        <button type="submit" className="button" disabled={loading}>
          <Search size={16} aria-hidden />
          {loading ? "Buscando..." : "Consultar"}
        </button>
      </form>

      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}

      {result && (
        <div className="admin-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <span className="eyebrow">
                {result.channel === "esic" ? "e-SIC · Acesso à Informação" : "Ouvidoria Regional"} ·{" "}
                {result.manifestationType}
              </span>
              <h2 className="m-0">{result.protocol}</h2>
            </div>
            <span className="badge">{requestStatusLabels[result.status] || result.status}</span>
          </div>

          <div className="grid gap-4 text-sm sm:grid-cols-3">
            <div>
              <strong className="block text-xs uppercase text-slate-500">Registrado em</strong>
              <span>{formatDateTime(result.createdAt)}</span>
            </div>
            <div>
              <strong className="block text-xs uppercase text-slate-500">Prazo legal</strong>
              <span>{formatDate(result.dueDate)}</span>
            </div>
            <div>
              <strong className="block text-xs uppercase text-slate-500">Município</strong>
              <span>{result.municipality || "Regional"}</span>
            </div>
          </div>

          <div>
            <strong className="block text-xs uppercase text-slate-500">Assunto</strong>
            <p className="mt-1 font-semibold text-slate-900">{result.subject}</p>
            <strong className="mt-3 block text-xs uppercase text-slate-500">Descrição</strong>
            <p className="mt-1 whitespace-pre-wrap text-sm">{result.description}</p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <strong className="block text-xs uppercase text-emerald-900">Resposta Oficial</strong>
            {result.responseText ? (
              <>
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-900">
                  {result.responseText}
                </p>
                <small className="text-xs text-emerald-900">
                  Respondido por {result.respondedBy || "Equipe CONSUD GOIÁS"} em{" "}
                  {formatDateTime(result.respondedAt)}
                </small>
              </>
            ) : (
              <p className="mt-2 mb-0 text-sm text-slate-700">
                Sua solicitação encontra-se em tramitação dentro do prazo legal.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
