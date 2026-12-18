'use client';
import { useState } from 'react';
import { useApi, rp } from '@/components/api';
import CreateAccount from '@/components/CreateAccount';

export default function Servers() {
  const { d, error } = useApi('/api/servers');
  const [m, setM] = useState(null);
  return (<>
    <h1>Servers</h1>
    {error && <p role="alert">{error}</p>}
    {d?.length === 0 && <div className="empty">Belum ada server. Admin perlu menambahkannya dulu.</div>}
    <div className="grid">{d?.map((s) => (
      <div className="card" key={s.id}>
        <h3>{s.name}</h3>
        <p className="mut" style={{ margin: '0 0 10px' }}>{s.domain}</p>
        <span className={'badge ' + s.status}>{s.status}</span>
        <table className="tbl"><tbody>
          <tr><td className="mut">Member</td><td>{rp(s.price_member)}</td></tr>
          <tr><td className="mut">Reseller</td><td>{rp(s.price_reseller)}</td></tr>
          <tr><td className="mut">Kuota</td><td>{s.quota || '-'} GB</td></tr>
          <tr><td className="mut">Limit IP</td><td>{s.ip_limit || '-'}</td></tr>
        </tbody></table>
        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn sm cy" disabled={s.status !== 'online'} onClick={() => setM({ s, trial: false })}>Create</button>
          <button className="btn sm ghost" disabled={s.status !== 'online'} onClick={() => setM({ s, trial: true })}>Trial</button>
          <button className="btn sm ghost" disabled title="Belum ada endpoint renew di daftar API">Renew</button>
        </div>
      </div>
    ))}</div>
    {m && <CreateAccount server={m.s} trial={m.trial} onClose={() => setM(null)} />}
  </>);
}
