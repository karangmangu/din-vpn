'use client';
import { useState } from 'react';
import { useApi, call, copy, tgl } from '@/components/api';
import { toast } from '@/components/Toaster';
import Modal from '@/components/Modal';
import { AccountDetail } from '@/components/CreateAccount';

export default function Accounts() {
  const { d, load } = useApi('/api/accounts');
  const [sel, setSel] = useState(null);
  const del = async (a) => {
    if (!confirm(`Hapus akun ${a.username}? Tindakan ini tidak bisa dibatalkan.`)) return;
    try { await call('/api/accounts?id=' + a.id, 'DELETE'); toast('Akun dihapus'); load(); }
    catch (e) { toast(e.message, 'err'); }
  };
  return (<>
    <h1>My Accounts</h1>
    <div className="card scroll">
      {d?.length === 0 && <div className="empty">Belum ada akun. Buka menu Servers untuk membuat akun atau trial.</div>}
      {d?.length > 0 && <table className="tbl">
        <thead><tr><th>Jenis</th><th>Username</th><th>Server</th><th>Dibuat</th><th>Expired</th><th>Status</th><th /></tr></thead>
        <tbody>{d.map((a) => (
          <tr key={a.id}>
            <td>{a.type.toUpperCase()}</td><td>{a.username}</td><td>{a.server_name}</td>
            <td>{tgl(a.created_at)}</td><td>{tgl(a.expires_at)}</td>
            <td><span className={'badge ' + a.status}>{a.status}</span></td>
            <td><div className="row">
              <button className="btn sm ghost" onClick={() => setSel(a)}>Detail</button>
              <button className="btn sm ghost" onClick={() => copy(a.config || '')}>Salin</button>
              <button className="btn sm ghost" disabled title="Belum ada endpoint renew di daftar API">Perpanjang</button>
              <button className="btn sm red" onClick={() => del(a)}>Hapus</button>
            </div></td>
          </tr>))}</tbody>
      </table>}
    </div>
    {sel && <Modal onClose={() => setSel(null)}><AccountDetail a={sel} /><div className="row" style={{ marginTop: 16 }}><button className="btn cy" onClick={() => setSel(null)}>Tutup</button></div></Modal>}
  </>);
}
