'use client';
import { useApi, rp, tgl } from '@/components/api';

export default function Dash() {
  const me = useApi('/api/me'), acc = useApi('/api/accounts'), tx = useApi('/api/transactions'), sv = useApi('/api/servers');
  const today = new Date().toDateString();
  const active = acc.d?.filter((a) => a.status === 'aktif').length ?? '-';
  const trials = acc.d?.filter((a) => a.is_trial && new Date(a.created_at).toDateString() === today).length ?? '-';
  return (<>
    <h1>Halo, {me.d?.name || '...'}</h1>
    <div className="grid">
      <div className="card"><div className="mut">Akun aktif</div><div className="big">{active}</div></div>
      <div className="card"><div className="mut">Trial hari ini</div><div className="big">{trials}</div></div>
      <div className="card"><div className="mut">Saldo</div><div className="big">{me.d ? rp(me.d.balance) : '-'}</div></div>
    </div>
    <h2 style={{ margin: '28px 0 12px' }}>Informasi server</h2>
    <div className="grid">
      {sv.d?.map((s) => (
        <div className="card" key={s.id}><h3>{s.name}</h3><span className={'badge ' + s.status}>{s.status}</span>
          {s.latency != null && <span className="mut"> &nbsp;{s.latency} ms</span>}</div>
      ))}
      {sv.d?.length === 0 && <div className="card mut">Belum ada server.</div>}
    </div>
    <h2 style={{ margin: '28px 0 12px' }}>Riwayat transaksi terbaru</h2>
    <div className="card scroll">
      {tx.d?.length ? <table className="tbl"><tbody>{tx.d.slice(0, 5).map((t) => (
        <tr key={t.id}><td>{tgl(t.created_at)}</td><td>{t.note || t.method}</td><td>{rp(t.amount)}</td><td><span className={'badge ' + t.status}>{t.status}</span></td></tr>
      ))}</tbody></table> : <div className="empty">Belum ada transaksi. Top up saldo untuk mulai membeli akun.</div>}
    </div>
  </>);
}
