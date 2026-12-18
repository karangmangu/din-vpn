import { sql } from '@/lib/db';
import { need, err, log } from '@/lib/auth';

export async function GET() {
  const [, e] = await need(true); if (e) return e;
  return Response.json(await sql`SELECT t.id, t.amount, t.method, t.status, t.note, t.created_at, u.email
    FROM transactions t JOIN users u ON u.id = t.user_id ORDER BY (t.status = 'pending') DESC, t.id DESC LIMIT 200`);
}
// Saldo bertambah hanya saat admin menandai transaksi pending sebagai success.
export async function PATCH(req) {
  const [u, e] = await need(true); if (e) return e;
  const { id, status } = await req.json();
  if (!['success', 'failed'].includes(status)) return err('Status tidak valid');
  const r = await sql`UPDATE transactions SET status = ${status}
    WHERE id = ${Number(id)} AND status = 'pending' RETURNING user_id, amount`;
  if (!r.length) return err('Transaksi sudah diproses atau tidak ada', 409);
  if (status === 'success')
    await sql`UPDATE users SET balance = balance + ${r[0].amount} WHERE id = ${r[0].user_id}`;
  await log(u.id, 'payment.' + status, `#${id}`);
  return Response.json({ ok: true });
}
