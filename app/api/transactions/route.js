import { sql } from '@/lib/db';
import { need } from '@/lib/auth';
export async function GET() {
  const [u, e] = await need(); if (e) return e;
  return Response.json(await sql`SELECT id, amount, method, status, note, created_at
    FROM transactions WHERE user_id = ${u.id} ORDER BY id DESC LIMIT 100`);
}
