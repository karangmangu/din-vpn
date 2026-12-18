import Link from 'next/link';
import { sql } from '@/lib/db';
import { serverStatus } from '@/lib/vpn';

export const dynamic = 'force-dynamic';

async function load() {
  try {
    const rows = await sql`SELECT key, value FROM settings`;
    const set = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    const [s] = await sql`SELECT * FROM servers WHERE active ORDER BY id LIMIT 1`;
    return { set, server: s ? { name: s.name, ...(await serverStatus(s)) } : null };
  } catch { return { set: {}, server: null }; }
}

export default async function Home() {
  const { set, server } = await load();
  const name = set.site_name || 'DIN-VPN';
  return (
    <div className="land">
      <header className="nav">
        <span className="brand">{set.logo_url ? <img src={set.logo_url} alt="" /> : <span className="dot" />}{name}</span>
        <div className="row"><Link href="/login" className="btn ghost sm">Masuk</Link><Link href="/register" className="btn sm">Daftar</Link></div>
      </header>
      <section className="hero">
        <div>
          <h1>Kelola akses VPN Anda dengan presisi.</h1>
          <p>Beli, coba, dan perpanjang akun SSH, VMess, VLESS, dan Trojan dari satu dashboard. Saldo, akun, dan riwayat transaksi tercatat rapi.</p>
          <div className="row">
            <Link href="/register" className="btn">Buat akun</Link>
            <Link href="/login" className="btn ghost">Saya sudah punya akun</Link>
            {set.contact && <a href={set.contact} className="btn ghost">Hubungi admin</a>}
          </div>
        </div>
        <aside className="status">
          <h3>Status server</h3>
          {server ? (<>
            <div className="kv"><span>{server.name}</span><b style={{ color: server.online ? '#0d9f6e' : '#c0392b' }}>{server.online ? 'Online' : 'Offline'}</b></div>
            {server.latency != null && <div className="kv"><span>Latency</span><b>{server.latency} ms</b></div>}
            {server.uptime != null && <div className="kv"><span>Uptime</span><b>{String(server.uptime)}</b></div>}
          </>) : <p>Belum ada server aktif.</p>}
        </aside>
      </section>
    </div>
  );
}
