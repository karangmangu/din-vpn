'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { call } from './api';

export default function Shell({ links, name, children }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const logout = async () => { await call('/api/auth/logout', 'POST'); location.href = '/'; };
  return (
    <div className="app">
      <div className="top">
        <span className="brand"><span className="dot" />{name}</span>
        <button className="btn sm ghost" onClick={() => setOpen(!open)} aria-label="Menu">Menu</button>
      </div>
      <nav className={'side ' + (open ? 'open' : '')} onClick={() => setOpen(false)}>
        <span className="brand"><span className="dot" />{name}</span>
        {links.map(([href, label]) => (
          <Link key={href} href={href} className={path === href ? 'on' : ''}>{label}</Link>
        ))}
        <span className="sp" />
        <button className="lnk" onClick={logout}>Logout</button>
      </nav>
      <main className="main">{children}</main>
    </div>
  );
}
