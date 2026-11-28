import { SignJWT, jwtVerify } from "jose";

export type AdminPayload = { id: number; email: string; name: string };

/**
 * AUTH_SECRET wajib di-set dan minimal 32 karakter.
 * Fallback hardcoded tidak dipakai agar token tidak bisa dipalsukan
 * saat aplikasi di-deploy dengan konfigurasi lupa.
 */
function getSecret(): Uint8Array {
  const raw = process.env.AUTH_SECRET;
  if (!raw || raw.length < 32) {
    throw new Error(
      "AUTH_SECRET wajib di-set dengan minimal 32 karakter acak. " +
        "Buat dengan: openssl rand -base64 48"
    );
  }
  return new TextEncoder().encode(raw);
}

export async function signAdmin(payload: AdminPayload) {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());
}

export async function verifyAdmin(token: string): Promise<AdminPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    if (typeof payload.email !== "string" || typeof payload.id !== "number")
      return null;
    return {
      id: payload.id as number,
      email: payload.email,
      name: (payload.name as string) ?? "Admin",
    };
  } catch {
    return null;
  }
}
