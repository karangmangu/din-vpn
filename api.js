'use client';
import { useCallback, useEffect, useState } from 'react';

export async function call(url, method = 'GET', body) {
  const r = await fetch(url, { method, headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Terjadi kesalahan');
  return j;
}
export function useApi(url) {
  const [d, setD] = useState(null);
  const [error, setError] = useState('');
  const load = useCallback(() => call(url).then(setD).catch((e) => setError(e.message)), [url]);
  useEffect(() => { load(); }, [load]);
  return { d, error, load };
}
export const rp = (n) => (Number(n) < 0 ? '-' : '') + 'Rp ' + Math.abs(Number(n)).toLocaleString('id-ID');
export const tgl = (s) => new Date(s).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
export const copy = (t) => navigator.clipboard.writeText(t).then(() => import('./Toaster').then((m) => m.toast('Tersalin')));
