'use client';
import { useApi, rp } from '@/components/api';

export default function Admin() {
  const { d } = useApi('/api/admin/stats');
  return (<>
    <h1>Admin</h1>
    <div className="grid">
      <div className="card"><div className="mut">Pengguna</div><div className="big">{d?.users ?? '-'}</div></div>
      <div className="card"><div className="mut">Akun aktif</div><div className="big">{d?.accounts ?? '-'}</div></div>
      <div className="card"><div className="mut">Top up menunggu verifikasi</div><div className="big">{d?.pending ?? '-'}</div></div>
      <div className="card"><div className="mut">Total top up sukses</div><div className="big">{d ? rp(d.topups) : '-'}</div></div>
    </div>
  </>);
}
