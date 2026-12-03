import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { checkOrigin, clientIp, rateLimit, startStaffSession, verifyPassword } from "@/lib/auth";
import { AppError, jsonError } from "@/lib/errors";

const loginSchema = z.object({
  email: z.email().max(180).transform((v) => v.toLowerCase()),
  password: z.string().min(4).max(128),
});

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const body = loginSchema.parse(await request.json());
    await rateLimit(`login:${clientIp(request)}:${body.email}`, 12, 10 * 60 * 1000);

    const row = await db()
      .prepare("SELECT * FROM users WHERE email = ? AND active = 1")
      .get(body.email);

    if (!row || !verifyPassword(body.password, String(row.password_hash))) {
      throw new AppError(401, "E-mail ou senha inválidos.");
    }

    const user = {
      id: String(row.id),
      name: String(row.name),
      email: String(row.email),
      role: row.role as "admin" | "revisor" | "editor",
      active: Number(row.active),
      createdAt: String(row.created_at),
    };

    await startStaffSession(user, "auth.login", { email: user.email });
    return NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    return jsonError(error);
  }
}
