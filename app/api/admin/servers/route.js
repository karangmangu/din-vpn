import { sql } from '@/lib/db';
import { need, err, log } from '@/lib/auth';

const n = (v) => Math.max(0, parseInt(v) || 0);
function clean(b) {
  if (!b.name?.trim() || !b.domain?.trim()) return null;
  if (!/^https?:\/\//.test(b.api_url || '')) return null;
  return { name: b.name.trim(), domain: b.domain.trim(), api_url: b.api_url.trim(), key: String(b.auth_key || ''),
    pm: n(b.price_member), pr: n(b.price_reseller), q: n(b.quota), ip: n(b.ip_limit),
    max: n(b.max_accounts), active: !!b.active };
}

export async function GET() {
  const [, e] = await need(true); if (e) return e;
  return Response.json(await sql`SELECT id, name, domain, api_url, price_member, price_reseller, quota,
    ip_limit, max_accounts, active, (auth_key <> '') AS has_key FROM servers ORDER BY id`);
}
export async function POST(req) {
  const [u, e] = await need(true); if (e) return e;
  const c = clean(await req.json()); if (!c) return err('Nama, domain, dan API URL (http/https) wajib diisi');
  const [r] = await sql`INSERT INTO servers (name, domain, api_url, auth_key, price_member, price_reseller, quota, ip_limit, max_accounts, active)
    VALUES (${c.name}, ${c.domain}, ${c.api_url}, ${c.key}, ${c.pm}, ${c.pr}, ${c.q}, ${c.ip}, ${c.max}, ${c.active}) RETURNING id`;
  await log(u.id, 'server.create', c.name);
  return Response.json({ id: r.id });
}
export async function PUT(req) {
  const [u, e] = await need(true); if (e) return e;
  const b = await req.json(); const c = clean(b); if (!c) return err('Data server tidak lengkap');
  await sql`UPDATE servers SET name=${c.name}, domain=${c.domain}, api_url=${c.api_url},
    auth_key = CASE WHEN ${c.key} = '' THEN auth_key ELSE ${c.key} END,
    price_member=${c.pm}, price_reseller=${c.pr}, quota=${c.q}, ip_limit=${c.ip}, max_accounts=${c.max}, active=${c.active}
    WHERE id=${Number(b.id)}`;
  await log(u.id, 'server.update', c.name);
  return Response.json({ ok: true });
}
export async function DELETE(req) {
  const [u, e] = await need(true); if (e) return e;
  const id = Number(new URL(req.url).searchParams.get('id'));
  try { await sql`DELETE FROM servers WHERE id = ${id}`; }
  catch { return err('Server masih punya akun pelanggan. Nonaktifkan saja.', 409); }
  await log(u.id, 'server.delete', `#${id}`);
  return Response.json({ ok: true });
}
