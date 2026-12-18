import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { sql } from './db';

const secret = () => new TextEncoder().encode(process.env.AUTH_SECRET);

export async function setSession(id) {
  const t = await new SignJWT({}).setSubject(String(id)).setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d').sign(secret());
  cookies().set('session', t, { httpOnly: true, sameSite: 'lax', path: '/',
    secure: process.env.NODE_ENV === 'production', maxAge: 60 * 60 * 24 * 7 });
}

export async function getUser() {
  const t = cookies().get('session')?.value;
  if (!t) return null;
  try {
    const { payload } = await jwtVerify(t, secret());
    const r = await sql`SELECT id, email, name, role, balance FROM users WHERE id = ${Number(payload.sub)}`;
    return r[0] || null;
  } catch { return null; }
}

export const err = (m, s = 400) => Response.json({ error: m }, { status: s });

// Mengembalikan [user, errorResponse]. admin=true mewajibkan role admin.
export async function need(admin = false) {
  const u = await getUser();
  if (!u) return [null, err('Silakan login dulu', 401)];
  if (admin && u.role !== 'admin') return [null, err('Akses ditolak', 403)];
  return [u, null];
}

export const log = (uid, action, detail = '') =>
  sql`INSERT INTO audit_log (user_id, action, detail) VALUES (${uid}, ${action}, ${detail})`;
