import { redirect } from 'next/navigation';
import AppShell from '@/components/AppShell';
import ProgressClient from '@/components/ProgressClient';
import { getCurrentUser } from '@/lib/auth';

export default async function Progress() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  return (
    <AppShell
      title="Progress"
      subtitle="Lihat perubahan kecil yang terus bertambah dari waktu ke waktu."
      user={user.username}
    >
      <ProgressClient />
    </AppShell>
  );
}
