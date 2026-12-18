import { sql } from '@/lib/db';
import { need } from '@/lib/auth';
export async function GET() {
  const [, e] = await need(true); if (e) return e;
  const [r] = await sql`SELECT
    (SELECT count(*)::int FROM users) AS users,
    (SELECT count(*)::int FROM accounts WHERE expires_at > now()) AS accounts,
    (SELECT count(*)::int FROM transactions WHERE status = 'pending') AS pending,
    (SELECT coalesce(sum(amount),0)::int FROM transactions WHERE status='success' AND method <> 'pembelian' AND method <> 'admin' AND amount > 0) AS topups`;
  return Response.json(r);
}
