'use client';
import { useEffect, useState } from 'react';
import { call } from '@/components/api';
import { toast } from '@/components/Toaster';

export default function Settings() {
  const [f, setF] = useState({ site_name: '', contact: '', logo_url: '' });
  useEffect(() => { call('/api/settings').then((s) => setF((o) => ({ ...o, ...s }))); }, []);
  const save = async () => { try { await call('/api/settings', 'PUT', f); toast('Pengaturan tersimpan'); } catch (e) { toast(e.message, 'err'); } };
  return (<>
    <h1>Settings</h1>
    <div className="card" style={{ maxWidth: 480 }}>
      <label>Nama website</label><input value={f.site_name} onChange={(e) => setF({ ...f, site_name: e.target.value })} />
      <label>Link kontak admin (mis. https://t.me/username)</label><input value={f.contact} onChange={(e) => setF({ ...f, contact: e.target.value })} />
      <label>URL logo</label><input value={f.logo_url} onChange={(e) => setF({ ...f, logo_url: e.target.value })} />
      <p className="mut">API URL dan Auth Key diatur per server di menu Manage Servers, dan hanya tersimpan di backend.</p>
      <button className="btn cy" onClick={save}>Simpan</button>
    </div>
  </>);
}
