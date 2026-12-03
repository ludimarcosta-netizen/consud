import { NextResponse } from "next/server";
import { ZodError } from "zod";

export class AppError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function jsonError(error: unknown) {
  if (error instanceof AppError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  if (error instanceof ZodError) {
    const first = error.issues[0];
    const message = first?.message || "Dados inválidos enviados na solicitação.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
  console.error("[PortalConsud] Erro interno:", error);
  return NextResponse.json(
    { error: "Ocorreu um erro interno ao processar a solicitação." },
    { status: 500 },
  );
}
