import { sql } from '@/lib/db';
import { need } from '@/lib/auth';
export async function GET() {
  const [, e] = await need(true); if (e) return e;
  return Response.json(await sql`SELECT l.id, l.action, l.detail, l.created_at, u.email
    FROM audit_log l LEFT JOIN users u ON u.id = l.user_id ORDER BY l.id DESC LIMIT 200`);
}
