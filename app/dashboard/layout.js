import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth';
import Shell from '@/components/Shell';

export default async function L({ children }) {
  const u = await getUser();
  if (!u) redirect('/login');
  const links = [['/dashboard', 'Dashboard'], ['/dashboard/servers', 'Servers'], ['/dashboard/accounts', 'My Accounts'],
    ['/dashboard/topup', 'Top Up'], ['/dashboard/transactions', 'Transactions'], ['/dashboard/profile', 'Profile']];
  if (u.role === 'admin') links.push(['/admin', 'Admin Panel']);
  return <Shell links={links} name="DIN-VPN">{children}</Shell>;
}
