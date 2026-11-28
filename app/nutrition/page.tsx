import { redirect } from 'next/navigation';
import AppShell from '@/components/AppShell';
import NutritionForm from '@/components/NutritionForm';
import { getCurrentUser } from '@/lib/auth';
import { NutritionCalculator } from '@/lib/calculators/NutritionCalculator';

export default async function Nutrition() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  const nutrition = user.nutrition;
  const input = nutrition
    ? {
        age: nutrition.age,
        gender: nutrition.gender as any,
        height: nutrition.height,
        weight: nutrition.weight,
        activityLevel: nutrition.activityLevel as any,
        goal: nutrition.goal as any,
      }
    : null;

  const initial = nutrition
    ? {
        age: String(nutrition.age),
        gender: nutrition.gender,
        height: String(nutrition.height),
        weight: String(nutrition.weight),
        activityLevel: nutrition.activityLevel,
        goal: nutrition.goal,
      }
    : null;

  const initialResult = input
    ? new NutritionCalculator(input).calculate()
    : null;

  return (
    <AppShell
      title="Nutrition"
      subtitle="Hitung kebutuhan tubuhmu, lalu simpan sebagai panduan harian."
      user={user.username}
    >
      <NutritionForm initial={initial} initialResult={initialResult} />
    </AppShell>
  );
}
