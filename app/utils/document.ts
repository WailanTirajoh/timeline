import { invoke } from "@tauri-apps/api/core";
import type { DeleteDocumentRequest } from "~/types/storage";

/**
 * Remove a document from storage
 */
export async function removeDocument(key: string): Promise<void> {
  const currentVersion = storageRegistry.getVersion(key);

  const request: DeleteDocumentRequest = {
    key,
    expected_version: currentVersion || null,
  };

  await invoke("storage_delete", {
    request: request,
    origin: WINDOW_ID,
  });

  storageRegistry.removeRef(key);
  storageRegistry.removeVersion(key);
  storageRegistry.removeListener(key);
}

/**
 * Get all document keys (for debugging)
 */
export async function getDocumentKeys(): Promise<string[]> {
  try {
    return await invoke<string[]>("storage_keys");
  } catch (error) {
    console.error("[getDocumentKeys] Failed:", error);
    return [];
  }
}

/**
 * Clear all documents (for testing)
 */
export async function clearDocumentStorage(): Promise<void> {
  if (import.meta.env.PROD) {
    throw new Error("clearDocumentStorage is not available in production");
  }

  await invoke("storage_clear");
  storageRegistry.clear();
}

/**
 * Get registry keys (local only)
 */
export function getRegistryKeys(): string[] {
  return storageRegistry.getKeys();
}
