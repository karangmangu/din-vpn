'use client';
import { useApi, call, rp } from '@/components/api';
import { toast } from '@/components/Toaster';

export default function Users() {
  const { d, load } = useApi('/api/admin/users');
  const patch = async (b) => { try { await call('/api/admin/users', 'PATCH', b); toast('Tersimpan'); load(); } catch (e) { toast(e.message, 'err'); } };
  const addBal = (u) => { const v = prompt(`Tambah saldo untuk ${u.email} (Rp, negatif untuk mengurangi):`); if (v) patch({ id: u.id, add_balance: v }); };
  return (<>
    <h1>Users</h1>
    <div className="card scroll">
      <table className="tbl"><thead><tr><th>Nama</th><th>Email</th><th>Role</th><th>Saldo</th><th>Akun</th><th /></tr></thead>
        <tbody>{d?.map((u) => (<tr key={u.id}><td>{u.name}</td><td>{u.email}</td>
          <td><select value={u.role} onChange={(e) => patch({ id: u.id, role: e.target.value })}><option>member</option><option>reseller</option><option>admin</option></select></td>
          <td>{rp(u.balance)}</td><td>{u.accounts}</td><td><button className="btn sm ghost" onClick={() => addBal(u)}>Ubah saldo</button></td></tr>))}</tbody></table>
    </div>
  </>);
}
