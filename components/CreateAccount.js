'use client';
import { useState } from 'react';
import Modal from './Modal';
import { call, copy, rp, tgl } from './api';
import { toast } from './Toaster';

export default function CreateAccount({ server, trial, onClose, onDone }) {
  const [f, setF] = useState({ type: 'ssh', username: '', password: '', days: 30 });
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async () => {
    setBusy(true);
    try {
      const r = await call('/api/accounts', 'POST', { ...f, days: Number(f.days), server_id: server.id, trial });
      setRes(r); onDone?.(); toast(trial ? 'Trial berhasil dibuat' : 'Akun berhasil dibuat');
    } catch (e) { toast(e.message, 'err'); }
    setBusy(false);
  };

  if (res) return <Modal onClose={onClose}><AccountDetail a={res} /><div className="row" style={{ marginTop: 16 }}><button className="btn cy" onClick={onClose}>Selesai</button></div></Modal>;

  return (
    <Modal onClose={onClose}>
      <h2>{trial ? 'Trial' : 'Buat akun'} di {server.name}</h2>
      <p className="mut">{trial ? 'Gratis, 1 hari, satu kali per hari.' : `Harga ${rp(server.price_member)} per 30 hari (member).`}</p>
      <label>Jenis akun</label>
      <select value={f.type} onChange={set('type')}>
        <option value="ssh">SSH</option><option value="vmess">VMess</option>
        <option value="vless">VLESS</option><option value="trojan">Trojan</option>
      </select>
      <label>Username</label>
      <input value={f.username} onChange={set('username')} placeholder="huruf kecil, angka, _" autoCapitalize="none" />
      <label>Password (jika diperlukan)</label>
      <input value={f.password} onChange={set('password')} />
      {!trial && (<>
        <label>Durasi</label>
        <select value={f.days} onChange={set('days')}>
          <option value={30}>30 hari</option><option value={60}>60 hari</option><option value={90}>90 hari</option>
        </select>
      </>)}
      <p className="mut">Kuota {server.quota || '-'} GB, limit IP {server.ip_limit || '-'}. Sesuai pengaturan server.</p>
      <div className="row" style={{ marginTop: 16 }}>
        <button className="btn cy" disabled={busy} onClick={submit}>{busy ? <span className="spin" /> : null}{trial ? 'Buat trial' : 'Buat akun'}</button>
        <button className="btn ghost" onClick={onClose}>Batal</button>
      </div>
    </Modal>
  );
}

export function AccountDetail({ a }) {
  let cfg = a.config || '';
  try { cfg = JSON.stringify(JSON.parse(cfg), null, 2); } catch {}
  return (<>
    <h2>Detail akun</h2>
    <table className="tbl"><tbody>
      <tr><td className="mut">Jenis</td><td>{a.type?.toUpperCase()}</td></tr>
      <tr><td className="mut">Username</td><td>{a.username}</td></tr>
      <tr><td className="mut">Password</td><td>{a.password || '-'}</td></tr>
      <tr><td className="mut">Domain</td><td>{a.domain}</td></tr>
      <tr><td className="mut">Dibuat</td><td>{tgl(a.created_at)}</td></tr>
      <tr><td className="mut">Expired</td><td>{tgl(a.expires_at)}</td></tr>
    </tbody></table>
    <label>Konfigurasi</label>
    <pre>{cfg}</pre>
    <button className="btn sm ghost" style={{ marginTop: 8 }} onClick={() => copy(cfg)}>Salin konfigurasi</button>
  </>);
}
