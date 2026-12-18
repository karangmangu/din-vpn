export const dynamic = 'force-dynamic';
import { sql } from '@/lib/db';
import { need, log } from '@/lib/auth';

export async function GET() {
  const r = await sql`SELECT key, value FROM settings`;
  return Response.json(Object.fromEntries(r.map((x) => [x.key, x.value])));
}
export async function PUT(req) {
  const [u, e] = await need(true); if (e) return e;
  const b = await req.json();
  for (const k of ['site_name', 'contact', 'logo_url']) {
    if (typeof b[k] === 'string')
      await sql`INSERT INTO settings (key, value) VALUES (${k}, ${b[k]})
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`;
  }
  await log(u.id, 'settings.update');
  return Response.json({ ok: true });
}
