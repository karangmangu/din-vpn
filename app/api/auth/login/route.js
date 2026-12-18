import bcrypt from 'bcryptjs';
import { sql } from '@/lib/db';
import { setSession, err, log } from '@/lib/auth';

export async function POST(req) {
  const { email, password } = await req.json();
  const r = await sql`SELECT id, password_hash FROM users WHERE email = ${String(email || '').trim().toLowerCase()}`;
  if (!r.length || !(await bcrypt.compare(String(password || ''), r[0].password_hash)))
    return err('Email atau password salah', 401);
  await setSession(r[0].id);
  await log(r[0].id, 'login');
  return Response.json({ ok: true });
}
