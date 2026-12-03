"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLogoForm({ initialLogoUrl }: { initialLogoUrl: string }) {
  const router = useRouter();
  const [logoUrl, setLogoUrl] = useState(initialLogoUrl);
  const [file, setFile] = useState<File>();
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; error: boolean }>();

  async function save(method: "PUT" | "DELETE", form: HTMLFormElement) {
    setBusy(true);
    setFeedback(undefined);
    try {
      if (method === "PUT" && file) {
        if (file.size > 1024 * 1024) {
          setFeedback({ text: "O logo deve ter até 1 MB.", error: true });
          return;
        }
        try {
          const image = await createImageBitmap(file);
          image.close();
        } catch {
          setFeedback({ text: "Não foi possível abrir o arquivo de imagem.", error: true });
          return;
        }
      }
      const response = await fetch("/api/admin/configuracao", {
        method,
        body: method === "PUT" ? file : undefined,
      });
      const data = await response.json();
      if (!response.ok) {
        setFeedback({ text: data.error || "Não foi possível atualizar o logo.", error: true });
        return;
      }
      setLogoUrl(data.logoUrl);
      setFile(undefined);
      form.reset();
      setFeedback({ text: "Logo atualizado no portal e no painel.", error: false });
      router.refresh();
    } catch {
      setFeedback({ text: "Falha de conexão ao atualizar o logo.", error: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="admin-card site-settings" onSubmit={(event) => {
      event.preventDefault();
      if (file) void save("PUT", event.currentTarget);
    }}>
      <h2>Logotipo</h2>
      <p>Usado no cabeçalho, no rodapé e na área administrativa.</p>
      <div className="logo-preview">
        <Image unoptimized key={logoUrl} src={logoUrl} alt="Logotipo atual" width={200} height={80} />
      </div>
      <label className="field">
        Novo arquivo
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          aria-describedby="logo-format"
          disabled={busy}
          onChange={(event) => setFile(event.target.files?.[0])}
        />
      </label>
      <p id="logo-format" className="text-sm">PNG, JPEG ou WebP de até 1 MB.</p>
      <div className="flex flex-wrap gap-2">
        <button className="button" disabled={busy || !file}>Salvar logo</button>
        <button
          className="button secondary"
          type="button"
          disabled={busy || !logoUrl.startsWith("/api/logo?")}
          onClick={(event) => {
            if (event.currentTarget.form) void save("DELETE", event.currentTarget.form);
          }}
        >
          Restaurar logo padrão
        </button>
      </div>
      {feedback && <p className="mt-4" role={feedback.error ? "alert" : "status"}>{feedback.text}</p>}
    </form>
  );
}
