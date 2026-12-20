const PREVIEW_SESSION_KEY = "wings-design-preview";

function envPreviewEnabled() {
  return import.meta.env.VITE_DESIGN_PREVIEW === "true";
}

export function designPreviewRequested() {
  if (!import.meta.env.DEV || typeof window === "undefined") return false;
  if (envPreviewEnabled()) return true;

  const params = new URLSearchParams(window.location.search);
  if (params.get("preview") === "1") {
    try {
      sessionStorage.setItem(PREVIEW_SESSION_KEY, "1");
    } catch {
      // Preview still works for this navigation.
    }
    return true;
  }

  try {
    return sessionStorage.getItem(PREVIEW_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export async function loadDesignPreview() {
  if (!import.meta.env.DEV) return null;
  if (!designPreviewRequested()) return null;
  return import("./designpreview-data.js");
}
