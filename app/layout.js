import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Toaster from '@/components/Toaster';

const font = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font' });
export const metadata = { title: 'DIN-VPN', description: 'Beli dan kelola akun VPN SSH, VMess, VLESS, dan Trojan.' };

export default function Root({ children }) {
  return (
    <html lang="id">
      <body className={font.variable}>{children}<Toaster /></body>
    </html>
  );
}
