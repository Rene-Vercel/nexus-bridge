let state = { url: "", lastSeen: 0 };

export default function handler(req, res) {
  const SECRET = process.env.NEXUS_SECRET || "nexus_rene_2026";
  if (req.method === "POST") {
    const { secret, url, offline } = req.body || {};
    if (secret !== SECRET) return res.status(401).json({ error: "Unauthorized" });
    if (offline) state = { url: "", lastSeen: 0 };
    else if (url) state = { url, lastSeen: Date.now() };
    return res.status(200).json({ ok: true });
  }
  const isOnline = state.url && (Date.now() - state.lastSeen < 30000);
  return res.status(200).json({ online: Boolean(isOnline), url: isOnline ? state.url : "" });
}
