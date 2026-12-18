'use client';
import { useApi, rp, tgl } from '@/components/api';

export default function Tx() {
  const { d } = useApi('/api/transactions');
  return (<>
    <h1>Transactions</h1>
    <div className="card scroll">
      {d?.length === 0 && <div className="empty">Belum ada transaksi.</div>}
      {d?.length > 0 && <table className="tbl"><thead><tr><th>Waktu</th><th>Keterangan</th><th>Metode</th><th>Jumlah</th><th>Status</th></tr></thead>
        <tbody>{d.map((t) => (<tr key={t.id}><td>{tgl(t.created_at)}</td><td>{t.note}</td><td>{t.method}</td><td>{rp(t.amount)}</td><td><span className={'badge ' + t.status}>{t.status}</span></td></tr>))}</tbody></table>}
    </div>
  </>);
}
