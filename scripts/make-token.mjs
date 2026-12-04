import { readFileSync } from "node:fs";
import { SignJWT } from "jose";
const text = readFileSync(".env.local", "utf8");
let secret = text.match(/^AUTH_SECRET=(.*)$/m)?.[1]?.trim();
if (secret?.startsWith('"') && secret.endsWith('"')) secret = secret.slice(1, -1);
if (!secret) throw new Error("AUTH_SECRET missing");
const token = await new SignJWT({ username: "admin", role: "admin" })
  .setProtectedHeader({ alg: "HS256" })
  .setIssuedAt()
  .setExpirationTime("1h")
  .sign(new TextEncoder().encode(secret));
process.stdout.write(token);
