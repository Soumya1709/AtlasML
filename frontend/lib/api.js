export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function j(path, opts) {
  let r;
  try { r = await fetch(API + path, { cache: "no-store", ...opts }); }
  catch { throw new Error(`Cannot reach the AtlasML backend at ${API}. Check that it is running and that CORS allows this origin.`); }
  if (!r.ok) {
    let d = r.statusText;
    try { const b = await r.json(); d = typeof b.detail === "string" ? b.detail : JSON.stringify(b.detail); } catch {}
    throw new Error(d);
  }
  return r.json();
}

export const api = {
  experiments: () => j("/experiments"),
  experiment: (id) => j(`/experiments/${id}`),
  status: (id) => j(`/experiments/${id}/status`),
  agents: (id) => j(`/experiments/${id}/agents`),
  artifacts: (id) => j(`/experiments/${id}/artifacts`),
  retry: (id, execId) => j(`/experiments/${id}/agents/${execId}/retry`, { method: "POST" }),
  upload: (file) => { const f = new FormData(); f.append("file", file); return j("/upload", { method: "POST", body: f }); },
  health: () => j("/health/"),
  pipeline: () => j("/pipeline/info"),
};

export const downloadUrl = (id, aid) => `${API}/experiments/${id}/artifacts/${aid}/download`;
