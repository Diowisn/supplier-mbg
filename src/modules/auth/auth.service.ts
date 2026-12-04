import { timingSafeEqual } from "node:crypto";

export type AuthResult =
  | { ok: true; username: string }
  | { ok: false; message: string };

function safeCompare(value: string, expected: string) {
  const a = Buffer.from(value);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function authenticate(username: string, password: string): AuthResult {
  const expectedUsername = process.env.ADMIN_USERNAME?.trim() || "admin";
  const expectedPassword = process.env.ADMIN_PASSWORD;

  if (!expectedPassword) {
    return {
      ok: false,
      message:
        "ADMIN_PASSWORD belum diatur. Tambahkan variabel tersebut di file .env.local.",
    };
  }

  const usernameOk = safeCompare(username.trim(), expectedUsername);
  const passwordOk = safeCompare(password, expectedPassword);

  if (!usernameOk || !passwordOk) {
    return { ok: false, message: "Username atau password tidak sesuai." };
  }

  return { ok: true, username: expectedUsername };
}
