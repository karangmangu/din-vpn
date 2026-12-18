import { sql } from '@/lib/db';
import { need, err, log } from '@/lib/auth';
import { createAccount, deleteAccount } from '@/lib/vpn';

export async function GET() {
  const [u, e] = await need(); if (e) return e;
  const r = await sql`SELECT a.id, a.type, a.username, a.password, a.config, a.is_trial, a.created_at, a.expires_at,
      s.name AS server_name, s.domain FROM accounts a JOIN servers s ON s.id = a.server_id
    WHERE a.user_id = ${u.id} ORDER BY a.id DESC`;
  return Response.json(r.map((a) => ({ ...a, status: new Date(a.expires_at) > new Date() ? 'aktif' : 'expired' })));
}

export async function POST(req) {
  const [u, e] = await need(); if (e) return e;
  const b = await req.json();
  const trial = !!b.trial;
  const days = trial ? 1 : Number(b.days);
  const type = String(b.type);
  const username = String(b.username || '').trim();
  if (!['ssh', 'vmess', 'vless', 'trojan'].includes(type)) return err('Jenis akun tidak valid');
  if (!/^[a-z0-9_]{3,20}$/.test(username)) return err('Username 3-20 karakter: huruf kecil, angka, atau _');
  if (!trial && ![30, 60, 90].includes(days)) return err('Durasi tidak valid');

  const [s] = await sql`SELECT * FROM servers WHERE id = ${Number(b.server_id)} AND active`;
  if (!s) return err('Server tidak tersedia', 404);
  const [{ n }] = await sql`SELECT count(*)::int AS n FROM accounts WHERE server_id = ${s.id}`;
  if (s.max_accounts > 0 && n >= s.max_accounts) return err('Server sudah penuh');
  if (trial) {
    const [{ t }] = await sql`SELECT count(*)::int AS t FROM accounts
      WHERE user_id = ${u.id} AND is_trial AND created_at::date = current_date`;
    if (t >= 1) return err('Trial hari ini sudah dipakai');
  }

  const price = trial ? 0 : (u.role === 'reseller' ? s.price_reseller : s.price_member) * Math.ceil(days / 30);
  if (price > 0) {
    const ok = await sql`UPDATE users SET balance = balance - ${price} WHERE id = ${u.id} AND balance >= ${price} RETURNING id`;
    if (!ok.length) return err('Saldo tidak cukup. Silakan top up dulu.');
  }
  try {
    const out = await createAccount(s, { type, username, password: b.password || undefined, days,
      quota: s.quota, ip_limit: s.ip_limit, trial });
    const expires = new Date(Date.now() + days * 864e5);
    const [acc] = await sql`INSERT INTO accounts (user_id, server_id, type, username, password, config, is_trial, expires_at)
      VALUES (${u.id}, ${s.id}, ${type}, ${username}, ${b.password || null}, ${JSON.stringify(out)}, ${trial}, ${expires})
      RETURNING id, type, username, password, config, created_at, expires_at`;
    if (price > 0) await sql`INSERT INTO transactions (user_id, amount, method, status, note)
      VALUES (${u.id}, ${-price}, 'pembelian', 'success', ${`${type} ${username} @ ${s.name}`})`;
    await log(u.id, trial ? 'account.trial' : 'account.create', `${type} ${username} @ ${s.name}`);
    return Response.json({ ...acc, domain: s.domain, server_name: s.name });
  } catch (x) {
    if (price > 0) await sql`UPDATE users SET balance = balance + ${price} WHERE id = ${u.id}`;
    return err(`Gagal membuat akun: ${x.message}`, 502);
  }
}

export async function DELETE(req) {
  const [u, e] = await need(); if (e) return e;
  const id = Number(new URL(req.url).searchParams.get('id'));
  const [a] = await sql`SELECT a.*, s.api_url, s.auth_key FROM accounts a JOIN servers s ON s.id = a.server_id
    WHERE a.id = ${id} AND a.user_id = ${u.id}`;
  if (!a) return err('Akun tidak ditemukan', 404);
  try { await deleteAccount(a, a); } catch (x) { return err(`Gagal menghapus di server: ${x.message}`, 502); }
  await sql`DELETE FROM accounts WHERE id = ${id}`;
  await log(u.id, 'account.delete', `${a.type} ${a.username}`);
  return Response.json({ ok: true });
}
