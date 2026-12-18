'use client';
import { useState } from 'react';
import { call } from '@/components/api';
import { toast } from '@/components/Toaster';

export default function Topup() {
  const [amount, setAmount] = useState(50000);
  const [method, setMethod] = useState('QRIS');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const go = async () => {
    setBusy(true);
    try { const r = await call('/api/topup', 'POST', { amount, method }); setDone(r.id); toast('Permintaan top up dibuat'); }
    catch (e) { toast(e.message, 'err'); }
    setBusy(false);
  };
  return (<>
    <h1>Top Up</h1>
    <div className="card" style={{ maxWidth: 440 }}>
      <label>Nominal (Rp)</label><input type="number" min={10000} step={5000} value={amount} onChange={(e) => setAmount(e.target.value)} />
      <label>Metode</label>
      <select value={method} onChange={(e) => setMethod(e.target.value)}><option>QRIS</option><option>Transfer bank</option><option>E-wallet</option></select>
      <p className="mut">Transaksi berstatus pending. Saldo baru bertambah setelah admin memverifikasi pembayaran Anda.</p>
      <button className="btn cy" disabled={busy} onClick={go}>{busy ? <span className="spin" /> : null}Buat permintaan top up</button>
      {done && <p>Permintaan #{done} tercatat. Kirim bukti pembayaran ke admin, lalu pantau statusnya di menu Transactions.</p>}
    </div>
  </>);
}
