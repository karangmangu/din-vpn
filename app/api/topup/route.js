import { sql } from '@/lib/db';
import { need, err, log } from '@/lib/auth';

export async function POST(req) {
  const [u, e] = await need(); if (e) return e;
  const { amount, method } = await req.json();
  const a = Math.floor(Number(amount));
  if (!(a >= 10000 && a <= 5000000)) return err('Nominal top up Rp 10.000 sampai Rp 5.000.000');
  if (!['QRIS', 'Transfer bank', 'E-wallet'].includes(method)) return err('Metode tidak valid');
  const [t] = await sql`INSERT INTO transactions (user_id, amount, method, note)
    VALUES (${u.id}, ${a}, ${method}, 'top up') RETURNING id`;
  await log(u.id, 'topup.request', `#${t.id} Rp${a} ${method}`);
  return Response.json({ id: t.id });
}
