// Semua komunikasi ke REST API VPN lewat file ini (hanya jalan di server).
// PENTING: nama parameter di bawah (toBody) harus disamakan dengan OpenAPI / dokumentasi
// API server Anda. Format autentikasi diatur lewat VPN_AUTH_HEADER dan VPN_AUTH_PREFIX.

async function call(server, method, path, payload, timeout = 15000) {
  const headers = { 'Content-Type': 'application/json' };
  headers[process.env.VPN_AUTH_HEADER || 'Authorization'] =
    (process.env.VPN_AUTH_PREFIX ?? 'Bearer ') + server.auth_key;
  let url = server.api_url.replace(/\/$/, '') + path;
  const opt = { method, headers, signal: AbortSignal.timeout(timeout), cache: 'no-store' };
  if (payload) {
    if (method === 'GET') url += '?' + new URLSearchParams(payload);
    else opt.body = JSON.stringify(payload);
  }
  const r = await fetch(url, opt);
  const text = await r.text();
  let data; try { data = JSON.parse(text); } catch { data = { raw: text }; }
  if (!r.ok) throw new Error(data.message || data.error || `API VPN membalas ${r.status}`);
  return data;
}

const toBody = (p) => ({
  type: p.type, username: p.username, password: p.password,
  days: p.days, quota: p.quota, ip_limit: p.ip_limit,
});

export const createAccount = (s, p) => call(s, 'POST', p.trial ? '/api/trial' : '/api/create', toBody(p));
export const deleteAccount = (s, a) => call(s, 'DELETE', '/api/delete', { type: a.type, username: a.username });

export async function serverStatus(s) {
  const t = Date.now();
  try {
    const d = await call(s, 'GET', '/api/status', null, 4000);
    return { online: true, latency: Date.now() - t, uptime: d.uptime ?? null };
  } catch { return { online: false, latency: null, uptime: null }; }
}
