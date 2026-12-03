"use client";
import { useEffect, useRef, useState } from "react";
import { Accessibility } from "lucide-react";

export function AccessibilityTools() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(100);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !container.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function resize(next: number) {
    const clamped = Math.min(140, Math.max(90, next));
    setSize(clamped);
    document.documentElement.style.fontSize = `${clamped}%`;
  }

  return (
    <div className="access-tools" ref={container}>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <Accessibility size={15} aria-hidden /> Acessibilidade
      </button>
      {open && (
        <div className="access-panel" role="region" aria-label="Opções de acessibilidade">
          <button
            type="button"
            onClick={() => document.documentElement.classList.toggle("high-contrast")}
          >
            Alternar alto contraste
          </button>
          <button type="button" onClick={() => resize(size + 10)}>
            Aumentar texto (A+)
          </button>
          <button type="button" onClick={() => resize(size - 10)}>
            Diminuir texto (A−)
          </button>
          <button
            type="button"
            onClick={() => {
              document.documentElement.classList.remove("high-contrast");
              resize(100);
            }}
          >
            Restaurar padrão
          </button>
        </div>
      )}
    </div>
  );
}
