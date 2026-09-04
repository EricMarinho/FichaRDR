import type { Language } from "@/i18n/dictionary";
import { dictionary } from "@/i18n/dictionary";

export type FirebaseErrorCode = "permission-denied" | "unavailable" | "network" | "unknown";

export function mapFirebaseError(error: unknown, lang: Language): { code: FirebaseErrorCode; message: string } {
  const raw = error as { code?: string; message?: string } | null;
  const code = raw?.code || "";

  if (code.includes("permission-denied") || code.includes("PERMISSION_DENIED") || (raw?.message || "").includes("Missing or insufficient permissions")) {
    return { code: "permission-denied", message: dictionary[lang]["error.permissionDenied"] };
  }
  if (code.includes("unavailable") || code.includes("UNAVAILABLE")) {
    return { code: "unavailable", message: dictionary[lang]["error.unavailable"] };
  }
  if (code.includes("network") || (raw?.message || "").toLowerCase().includes("network") || (raw?.message || "").includes("Failed to get document")) {
    return { code: "network", message: dictionary[lang]["error.network"] };
  }
  return { code: "unknown", message: dictionary[lang]["error.unknown"] };
}

export function isPermissionDenied(error: unknown): boolean {
  const raw = error as { code?: string; message?: string } | null;
  const code = raw?.code || "";
  const msg = raw?.message || "";
  return code.includes("permission-denied") || msg.includes("Missing or insufficient permissions");
}
