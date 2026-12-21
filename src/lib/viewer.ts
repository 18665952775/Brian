import { headers } from "next/headers";
import { getIdentity, type Identity } from "../../cursor/identity";

export async function readViewer(): Promise<Identity> {
  return getIdentity(await headers());
}

export function viewerCanEdit(identity: Identity): boolean {
  if (!identity.verified) return false;
  if (identity.kind !== "person") return false;
  const allow = (process.env.STUDIO_EDITOR_EMAILS ?? "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  if (allow.length > 0) return allow.includes(identity.email.trim().toLowerCase());
  return true;
}
