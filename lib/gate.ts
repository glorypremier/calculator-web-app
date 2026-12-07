export const GATE_COOKIE = "glory_gate";

export async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export async function gateToken(): Promise<string | null> {
  const password = process.env.APP_PASSWORD;
  return password ? sha256(password) : null;
}
