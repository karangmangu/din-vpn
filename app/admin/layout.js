import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth';
import Shell from '@/components/Shell';

export default async function L({ children }) {
  const u = await getUser();
  if (!u) redirect('/login');
  if (u.role !== 'admin') redirect('/dashboard');
  const links = [['/admin', 'Dashboard'], ['/admin/servers', 'Manage Servers'], ['/admin/users', 'Users'],
    ['/admin/settings', 'Settings'], ['/admin/payment', 'Payment'], ['/admin/audit', 'Audit Log'], ['/dashboard', 'Ke area pelanggan']];
  return <Shell links={links} name="DIN-VPN Admin">{children}</Shell>;
}
