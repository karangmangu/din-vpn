'use client';
import { useApi, rp } from '@/components/api';

export default function Profile() {
  const { d } = useApi('/api/me');
  return (<>
    <h1>Profile</h1>
    <div className="card" style={{ maxWidth: 440 }}>
      {d && <table className="tbl"><tbody>
        <tr><td className="mut">Nama</td><td>{d.name}</td></tr>
        <tr><td className="mut">Email</td><td>{d.email}</td></tr>
        <tr><td className="mut">Role</td><td>{d.role}</td></tr>
        <tr><td className="mut">Saldo</td><td>{rp(d.balance)}</td></tr>
      </tbody></table>}
    </div>
  </>);
}
