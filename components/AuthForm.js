'use client';
import Link from 'next/link';
import { useState } from 'react';
import { call } from './api';

export default function AuthForm({ mode }) {
  const reg = mode === 'register';
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const go = async (e) => {
    e.preventDefault(); setBusy(true); setError('');
    try { await call(reg ? '/api/auth/register' : '/api/auth/login', 'POST', f); location.href = '/dashboard'; }
    catch (x) { setError(x.message); setBusy(false); }
  };
  return (
    <div className="land"><form className="auth" onSubmit={go}>
      <h1>{reg ? 'Buat akun DIN-VPN' : 'Masuk ke DIN-VPN'}</h1>
      {reg && (<><label>Nama</label><input value={f.name} onChange={set('name')} required /></>)}
      <label>Email</label><input type="email" value={f.email} onChange={set('email')} required />
      <label>Password</label><input type="password" value={f.password} onChange={set('password')} minLength={reg ? 8 : 1} required />
      {error && <p role="alert" style={{ color: '#c0392b' }}>{error}</p>}
      <div className="row" style={{ marginTop: 18 }}>
        <button className="btn" disabled={busy}>{busy ? <span className="spin" /> : null}{reg ? 'Daftar' : 'Masuk'}</button>
        <Link href={reg ? '/login' : '/register'} className="btn ghost">{reg ? 'Sudah punya akun' : 'Daftar'}</Link>
      </div>
    </form></div>
  );
}
