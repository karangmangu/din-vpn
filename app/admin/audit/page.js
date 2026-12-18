'use client';
import { useApi, tgl } from '@/components/api';

export default function Audit() {
  const { d } = useApi('/api/admin/audit');
  return (<>
    <h1>Audit Log</h1>
    <div className="card scroll">
      {d?.length === 0 && <div className="empty">Belum ada aktivitas.</div>}
      <table className="tbl"><tbody>{d?.map((l) => (<tr key={l.id}><td>{tgl(l.created_at)}</td><td>{l.email || '-'}</td><td>{l.action}</td><td className="mut">{l.detail}</td></tr>))}</tbody></table>
    </div>
  </>);
}
