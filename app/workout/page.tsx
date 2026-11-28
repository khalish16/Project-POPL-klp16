import { redirect } from 'next/navigation';
import WorkoutClient from '@/components/WorkoutClient';
import { getCurrentUser } from '@/lib/auth';

export default async function Workout() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  return <WorkoutClient username={user.username} />;
}
