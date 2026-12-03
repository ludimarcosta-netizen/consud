"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";

const municipalitiesList = [
  "Jataí",
  "Rio Verde",
  "Chapadão do Céu",
  "Mineiros",
  "Santa Helena de Goiás",
  "Caiapônia",
  "Serranópolis",
  "Aporé",
  "Itajá",
  "Itarumã",
  "Lagoa Santa",
  "Montividiu",
  "Perolândia",
  "Portelândia",
  "Outro município",
];

export function AtendimentoForm({
  channel,
  types,
}: {
  channel: "esic" | "ouvidoria";
  types: string[];
}) {
  const [manifestationType, setManifestationType] = useState(types[0] || "Solicitação");
  const [anonymous, setAnonymous] = useState(false);
  const [requesterName, setRequesterName] = useState("");
  const [requesterEmail, setRequesterEmail] = useState("");
  const [requesterPhone, setRequesterPhone] = useState("");
  const [municipality, setMunicipality] = useState("Jataí");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<{
    protocol: string;
    trackingCode: string;
    dueDate: string;
  } | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/atendimento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel,
          manifestationType,
          anonymous: channel === "ouvidoria" ? anonymous : false,
          requesterName,
          requesterEmail,
          requesterPhone,
          municipality,
          subject,
          description,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Não foi possível registrar sua solicitação.");
        return;
      }
      setCreated(data);
    } catch {
      setError("Falha de comunicação ao enviar o formulário.");
    } finally {
      setLoading(false);
    }
  }

  if (created) {
    return (
      <div className="admin-card">
        <div className="mb-4 flex items-center gap-3 text-emerald-800">
          <CheckCircle2 size={28} aria-hidden />
          <h2 className="m-0">Protocolo registrado com sucesso</h2>
        </div>
        <p className="text-sm">
          Guarde o número de protocolo e o código de acompanhamento para consultar o andamento ou a
          resposta oficial a qualquer momento.
        </p>
        <div className="my-4 grid gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5 sm:grid-cols-3">
          <div>
            <span className="block text-xs font-bold uppercase text-emerald-900">Protocolo</span>
            <strong className="tabular text-lg text-slate-900">{created.protocol}</strong>
          </div>
          <div>
            <span className="block text-xs font-bold uppercase text-emerald-900">
              Código de acompanhamento
            </span>
            <strong className="tabular text-lg text-slate-900">{created.trackingCode}</strong>
          </div>
          <div>
            <span className="block text-xs font-bold uppercase text-emerald-900">
              Prazo legal estimado
            </span>
            <strong className="tabular text-lg text-slate-900">
              {created.dueDate.split("-").reverse().join("/")}
            </strong>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/atendimento/consulta" className="button">
            Consultar andamento do protocolo
          </Link>
          <button
            type="button"
            className="button secondary"
            onClick={() => {
              setCreated(null);
              setSubject("");
              setDescription("");
            }}
          >
            Registrar nova manifestação
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="admin-card space-y-5" onSubmit={handleSubmit}>
      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field">
          Tipo de manifestação
          <select
            value={manifestationType}
            onChange={(e) => setManifestationType(e.target.value)}
            required
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          Município de origem
          <select value={municipality} onChange={(e) => setMunicipality(e.target.value)}>
            {municipalitiesList.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
      </div>

      {channel === "ouvidoria" && (
        <label className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm font-semibold text-slate-800">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
          />
          Registrar manifestação anônima (seus dados pessoais não serão gravados)
        </label>
      )}

      {(!anonymous || channel === "esic") && (
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="field">
            Nome completo *
            <input
              type="text"
              required
              minLength={3}
              maxLength={140}
              value={requesterName}
              onChange={(e) => setRequesterName(e.target.value)}
              placeholder="Seu nome completo"
            />
          </label>
          <label className="field">
            E-mail para retorno *
            <input
              type="email"
              required
              maxLength={180}
              value={requesterEmail}
              onChange={(e) => setRequesterEmail(e.target.value)}
              placeholder="nome@exemplo.com"
            />
          </label>
          <label className="field">
            Telefone / WhatsApp (opcional)
            <input
              type="text"
              maxLength={40}
              value={requesterPhone}
              onChange={(e) => setRequesterPhone(e.target.value)}
              placeholder="(64) 99999-0000"
            />
          </label>
        </div>
      )}

      <label className="field">
        Assunto *
        <input
          type="text"
          required
          minLength={5}
          maxLength={180}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Resumo objetivo do pedido ou manifestação"
        />
      </label>

      <label className="field">
        Descrição detalhada *
        <textarea
          rows={5}
          required
          minLength={15}
          maxLength={5000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descreva com clareza as informações solicitadas ou o relato para a Ouvidoria..."
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <small className="text-xs text-slate-600">
          Tratamento em conformidade com a LAI (Lei nº 12.527/2011) e LGPD (Lei nº 13.709/2018).
        </small>
        <button type="submit" className="button" disabled={loading}>
          <Send size={16} aria-hidden />
          {loading ? "Enviando..." : "Enviar solicitação"}
        </button>
      </div>
    </form>
  );
}
