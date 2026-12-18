'use client';
import { useEffect, useState } from 'react';

export function toast(msg, type = 'ok') {
  window.dispatchEvent(new CustomEvent('toast', { detail: { msg, type } }));
}
export default function Toaster() {
  const [t, setT] = useState(null);
  useEffect(() => {
    let id;
    const h = (e) => { setT(e.detail); clearTimeout(id); id = setTimeout(() => setT(null), 3500); };
    window.addEventListener('toast', h);
    return () => window.removeEventListener('toast', h);
  }, []);
  return t ? <div className={'toast ' + (t.type === 'err' ? 'err' : '')} role="status">{t.msg}</div> : null;
}
