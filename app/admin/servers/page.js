'use client';
import { useState } from 'react';
import { useApi, call, rp } from '@/components/api';
import { toast } from '@/components/Toaster';
import Modal from '@/components/Modal';

const blank = { name: '', domain: '', api_url: '', auth_key: '', price_member: 0, price_reseller: 0, quota: 0, ip_limit: 0, max_accounts: 0, active: true };
const F = [['name', 'Nama server'], ['domain', 'Domain'], ['api_url', 'API URL (https://...)'], ['auth_key', 'Auth Key'],
  ['price_member', 'Harga member (per 30 hari)'], ['price_reseller', 'Harga reseller (per 30 hari)'],
  ['quota', 'Kuota (GB)'], ['ip_limit', 'Limit IP'], ['max_accounts', 'Batas akun (0 = tanpa batas)']];

export default function Manage() {
  const { d, load } = useApi('/api/admin/servers');
  const [f, setF] = useState(null);
  const save = async () => {
    try { await call('/api/admin/servers', f.id ? 'PUT' : 'POST', f); toast('Server tersimpan'); setF(null); load(); }
    catch (e) { toast(e.message, 'err'); }
  };
  const toggle = async (s) => { try { await call('/api/admin/servers', 'PUT', { ...s, auth_key: '', active: !s.active }); load(); } catch (e) { toast(e.message, 'err'); } };
  const del = async (s) => {
    if (!confirm(`Hapus server ${s.name}?`)) return;
    try { await call('/api/admin/servers?id=' + s.id, 'DELETE'); toast('Server dihapus'); load(); } catch (e) { toast(e.message, 'err'); }
  };
  return (<>
    <div className="row" style={{ justifyContent: 'space-between' }}><h1>Manage Servers</h1><button className="btn cy" onClick={() => setF(blank)}>Tambah server</button></div>
    <div className="card scroll">
      {d?.length === 0 && <div className="empty">Belum ada server. Tambahkan server pertama Anda.</div>}
      {d?.length > 0 && <table className="tbl"><thead><tr><th>Nama</th><th>Domain</th><th>Member</th><th>Reseller</th><th>Auth Key</th><th>Status</th><th /></tr></thead>
        <tbody>{d.map((s) => (<tr key={s.id}><td>{s.name}</td><td>{s.domain}</td><td>{rp(s.price_member)}</td><td>{rp(s.price_reseller)}</td>
          <td>{s.has_key ? 'tersimpan' : 'kosong'}</td><td><span className={'badge ' + (s.active ? 'aktif' : 'nonaktif')}>{s.active ? 'aktif' : 'nonaktif'}</span></td>
          <td><div className="row"><button className="btn sm ghost" onClick={() => setF({ ...s, auth_key: '' })}>Edit</button>
            <button className="btn sm ghost" onClick={() => toggle(s)}>{s.active ? 'Nonaktifkan' : 'Aktifkan'}</button>
            <button className="btn sm red" onClick={() => del(s)}>Hapus</button></div></td></tr>))}</tbody></table>}
    </div>
    {f && <Modal onClose={() => setF(null)}>
      <h2>{f.id ? 'Edit server' : 'Tambah server'}</h2>
      {F.map(([k, l]) => (<div key={k}><label>{l}</label>
        <input type={k === 'auth_key' ? 'password' : k.match(/price|quota|ip|max/) ? 'number' : 'text'} value={f[k]}
          placeholder={k === 'auth_key' && f.id ? 'Kosongkan jika tidak diubah' : ''} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></div>))}
      <label className="chk"><input type="checkbox" checked={f.active} onChange={(e) => setF({ ...f, active: e.target.checked })} />Server aktif</label>
      <div className="row" style={{ marginTop: 16 }}><button className="btn cy" onClick={save}>Simpan</button><button className="btn ghost" onClick={() => setF(null)}>Batal</button></div>
    </Modal>}
  </>);
}
