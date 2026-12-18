import { sql } from '@/lib/db';
import { need } from '@/lib/auth';
import { serverStatus } from '@/lib/vpn';

export async function GET() {
  const [, e] = await need(); if (e) return e;
  const rows = await sql`SELECT * FROM servers ORDER BY id`;
  const out = await Promise.all(rows.map(async (s) => {
    const st = s.active ? await serverStatus(s) : null;
    return {
      id: s.id, name: s.name, domain: s.domain, price_member: s.price_member,
      price_reseller: s.price_reseller, quota: s.quota, ip_limit: s.ip_limit,
      status: !s.active ? 'nonaktif' : st.online ? 'online' : 'offline',
      latency: st?.latency ?? null,
    };
  }));
  return Response.json(out);
}
