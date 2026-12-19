import { headers } from "next/headers";
import { getIdentity, type Identity } from "../../cursor/identity";

export async function readViewer(): Promise<Identity> {
  return getIdentity(await headers());
}

export function viewerCanEdit(identity: Identity): boolean {
  if (!identity.verified) return false;
  if (identity.kind === "key") return false;
  return true;
}
