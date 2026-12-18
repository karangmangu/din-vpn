'use client';
import { useApi, call, rp, tgl } from '@/components/api';
import { toast } from '@/components/Toaster';

export default function Pay() {
  const { d, load } = useApi('/api/admin/transactions');
  const set = async (t, status) => {
    if (!confirm(`Tandai #${t.id} (${rp(t.amount)}) sebagai ${status}?`)) return;
    try { await call('/api/admin/transactions', 'PATCH', { id: t.id, status }); toast('Diperbarui'); load(); } catch (e) { toast(e.message, 'err'); }
  };
  return (<>
    <h1>Payment</h1>
    <p className="mut">Tandai success hanya setelah dana benar-benar masuk. Saldo pelanggan bertambah saat itu.</p>
    <div className="card scroll">
      <table className="tbl"><thead><tr><th>#</th><th>Waktu</th><th>Pengguna</th><th>Metode</th><th>Jumlah</th><th>Status</th><th /></tr></thead>
        <tbody>{d?.map((t) => (<tr key={t.id}><td>{t.id}</td><td>{tgl(t.created_at)}</td><td>{t.email}</td><td>{t.method}</td><td>{rp(t.amount)}</td>
          <td><span className={'badge ' + t.status}>{t.status}</span></td>
          <td>{t.status === 'pending' && t.method !== 'pembelian' && <div className="row"><button className="btn sm cy" onClick={() => set(t, 'success')}>Success</button><button className="btn sm red" onClick={() => set(t, 'failed')}>Failed</button></div>}</td></tr>))}</tbody></table>
    </div>
  </>);
}
