import { sql } from '@/lib/db';
import { need, err, log } from '@/lib/auth';

export async function GET() {
  const [, e] = await need(true); if (e) return e;
  return Response.json(await sql`SELECT u.id, u.email, u.name, u.role, u.balance, u.created_at,
    (SELECT count(*)::int FROM accounts a WHERE a.user_id = u.id) AS accounts FROM users u ORDER BY u.id DESC`);
}
export async function PATCH(req) {
  const [u, e] = await need(true); if (e) return e;
  const { id, role, add_balance } = await req.json();
  if (role) {
    if (!['member', 'reseller', 'admin'].includes(role)) return err('Role tidak valid');
    if (Number(id) === u.id && role !== 'admin') return err('Tidak bisa menurunkan role diri sendiri');
    await sql`UPDATE users SET role = ${role} WHERE id = ${Number(id)}`;
    await log(u.id, 'user.role', `#${id} -> ${role}`);
  }
  if (add_balance) {
    const a = Math.trunc(Number(add_balance));
    await sql`UPDATE users SET balance = GREATEST(balance + ${a}, 0) WHERE id = ${Number(id)}`;
    await sql`INSERT INTO transactions (user_id, amount, method, status, note)
      VALUES (${Number(id)}, ${a}, 'admin', 'success', 'penyesuaian saldo oleh admin')`;
    await log(u.id, 'user.balance', `#${id} ${a}`);
  }
  return Response.json({ ok: true });
}
