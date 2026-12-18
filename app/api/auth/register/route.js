import bcrypt from 'bcryptjs';
import { sql } from '@/lib/db';
import { setSession, err, log } from '@/lib/auth';

export async function POST(req) {
  const { name, email, password } = await req.json();
  const mail = String(email || '').trim().toLowerCase();
  if (!String(name || '').trim()) return err('Nama wajib diisi');
  if (!/^\S+@\S+\.\S+$/.test(mail)) return err('Email tidak valid');
  if (String(password || '').length < 8) return err('Password minimal 8 karakter');
  const hash = await bcrypt.hash(password, 10);
  const r = await sql`INSERT INTO users (email, name, password_hash) VALUES (${mail}, ${name.trim()}, ${hash})
    ON CONFLICT (email) DO NOTHING RETURNING id`;
  if (!r.length) return err('Email sudah terdaftar', 409);
  await setSession(r[0].id);
  await log(r[0].id, 'register', mail);
  return Response.json({ ok: true });
}
