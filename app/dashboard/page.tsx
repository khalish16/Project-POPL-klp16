import Link from 'next/link';
import { redirect } from 'next/navigation';
import AppShell from '@/components/AppShell';
import Icon, { type IconName } from '@/components/Icon';
import ProgressRing from '@/components/ProgressRing';
import WeightChart from '@/components/WeightChart';
import { getCurrentUser } from '@/lib/auth';
import { NutritionCalculator } from '@/lib/calculators/NutritionCalculator';
import { prisma } from '@/lib/prisma';

const number = new Intl.NumberFormat('id-ID');
const shortDate = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
});

export default async function Dashboard() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  const recent = await prisma.bodyProgress.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    take: 12,
  });

  const progress = [...recent].reverse();
  const active = await prisma.workoutSession.findFirst({
    where: { userId: user.id, status: 'AKTIF' },
    include: {
      exercises: { include: { sets: true }, orderBy: { orderIndex: 'asc' } },
    },
  });

  const nutrition = user.nutrition;
  const calc = nutrition
    ? new NutritionCalculator({
        age: nutrition.age,
        gender: nutrition.gender as any,
        height: nutrition.height,
        weight: nutrition.weight,
        activityLevel: nutrition.activityLevel as any,
        goal: nutrition.goal as any,
      }).calculate()
    : null;

  const latest = progress.at(-1) ?? null;
  const earliest = progress.at(0) ?? null;
  const currentWeight = latest?.weight ?? user.profile?.weight ?? null;
  const targetWeight = user.profile?.targetWeight ?? null;

  let rawPercent = 0;
  if (
    targetWeight !== null &&
    earliest !== null &&
    latest !== null &&
    earliest.weight !== targetWeight
  ) {
    rawPercent =
      ((earliest.weight - latest.weight) / (earliest.weight - targetWeight)) * 100;
  }

  const percent = Math.round(Math.max(0, Math.min(100, rawPercent)));
  const remaining =
    targetWeight !== null && currentWeight !== null
      ? Math.abs(currentWeight - targetWeight)
      : null;
  const delta =
    earliest !== null && latest !== null ? latest.weight - earliest.weight : null;
  const activeSets =
    active?.exercises.reduce((total, exercise) => total + exercise.sets.length, 0) ??
    0;

  return (
    <AppShell
      title={`Halo, ${user.username}`}
      subtitle="Ini ringkasanmu hari ini. Kecil-kecil konsisten, ya."
      user={user.username}
    >
      <div className="grid gap-5 lg:grid-cols-12">
        <section className="relative overflow-hidden rounded-[32px] bg-sky-200 p-6 shadow-card sm:p-8 lg:col-span-7">
          <div
            aria-hidden
            className="absolute -right-10 -top-12 h-52 w-52 rounded-full bg-white/25"
          />
          <div
            aria-hidden
            className="absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-white/20"
          />

          <div className="relative flex items-center justify-between">
            <span className="chip bg-white/50 text-sky-600">
              <Icon name="target" size={13} />
              Your progress
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/50 px-3 py-1.5 text-[11px] font-extrabold text-ink-soft">
              <Icon name="calendar" size={13} />
              {latest ? shortDate.format(latest.createdAt) : 'Belum ada data'}
            </span>
          </div>

          <div className="relative mt-6 flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-sky-600/80">
                Menuju target
              </p>
              <p className="num mt-1 text-6xl font-extrabold tracking-[-0.07em] text-ink">
                {targetWeight !== null ? `${percent}%` : '—'}
              </p>
              <p className="mt-3 max-w-[17rem] text-sm font-semibold leading-6 text-ink-soft/75">
                {targetWeight === null
                  ? 'Atur target berat badanmu agar progres bisa diukur.'
                  : remaining !== null
                    ? `${remaining.toFixed(1)} kg lagi menuju ${targetWeight} kg.`
                    : 'Catat berat badan untuk melihat arah progres.'}
              </p>

              <Link
                href="/progress"
                className="btn-primary mt-5 bg-ink px-5 hover:bg-ink-soft"
              >
                Lihat progress
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>

            <ProgressRing value={percent} size={168} stroke={12}>
              <span className="num text-3xl font-extrabold text-ink">
                {currentWeight !== null ? currentWeight : '—'}
              </span>
              <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/55">
                kg sekarang
              </span>
            </ProgressRing>
          </div>
        </section>

        <div className="grid gap-5 lg:col-span-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <MiniStat
              icon="scale"
              tone="bg-mint-100"
              iconTone="text-mint-600"
              label="Berat saat ini"
              value={currentWeight !== null ? `${currentWeight} kg` : '—'}
              sub={
                latest
                  ? `Update ${shortDate.format(latest.createdAt)}`
                  : 'Belum ada catatan'
              }
            />
            <MiniStat
              icon="flame"
              tone="bg-butter-100"
              iconTone="text-butter-600"
              label="Target kalori"
              value={calc ? `${number.format(Math.round(calc.calories))} kcal` : '—'}
              sub={calc ? `Protein ${Math.round(calc.protein)} g` : 'Atur nutrisi'}
            />
          </div>

          {active ? (
            <div className="rounded-[28px] bg-butter-100 p-6">
              <div className="flex items-center justify-between">
                <span className="chip bg-white/60 text-butter-600">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-butter-600" />
                  Workout aktif
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/60 text-ink">
                  <Icon name="dumbbell" size={18} />
                </span>
              </div>
              <h2 className="mt-5 text-xl font-extrabold tracking-[-0.02em] text-ink">
                {active.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-ink-soft/65">
                {active.exercises.length} exercise · {activeSets} set tercatat
              </p>
              <Link
                href="/workout"
                className="btn-primary mt-5 w-full bg-ink hover:bg-ink-soft"
              >
                Lanjut workout
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          ) : (
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-mint-100 text-mint-600">
                  <Icon name="dumbbell" size={18} />
                </span>
                <span className="chip-neutral">Hari ini</span>
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-ink">
                Belum ada sesi aktif
              </h2>
              <p className="mt-1 text-sm font-medium leading-6 text-ink-muted">
                Mulai sesi baru dan catat set pertamamu.
              </p>
              <Link href="/workout" className="btn-accent mt-4 w-full">
                Mulai workout
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <section className="card card-pad lg:col-span-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="section-title">Tren berat badan</h2>
              <p className="muted mt-1">12 catatan terakhir</p>
            </div>
            <Link href="/progress" className="icon-btn" aria-label="Buka progress">
              <Icon name="arrow-up-right" size={17} />
            </Link>
          </div>

          {progress.length > 0 ? (
            <>
              <div className="mt-5">
                <WeightChart
                  labels={progress.map((item) =>
                    shortDate.format(item.createdAt)
                  )}
                  data={progress.map((item) => item.weight)}
                />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line/70 pt-5">
                <ChartStat label="Catatan" value={`${progress.length}`} />
                <ChartStat
                  label="Perubahan"
                  value={
                    delta === null
                      ? '—'
                      : `${delta > 0 ? '+' : ''}${delta.toFixed(1)} kg`
                  }
                />
                <ChartStat
                  label="Target"
                  value={targetWeight !== null ? `${targetWeight} kg` : '—'}
                />
              </div>
            </>
          ) : (
            <div className="mt-6 flex h-64 flex-col items-center justify-center rounded-[24px] bg-cream-50 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink-muted shadow-card">
                <Icon name="trend" size={22} />
              </span>
              <p className="mt-4 text-sm font-bold text-ink">Belum ada data berat.</p>
              <p className="mt-1 text-xs font-medium text-ink-muted">
                Catat berat pertamamu untuk memulai grafik.
              </p>
              <Link href="/progress" className="btn-secondary mt-4">
                Catat sekarang
              </Link>
            </div>
          )}
        </section>

        <section className="rounded-[28px] bg-mint-200 p-6 lg:col-span-4">
          <div className="flex items-center justify-between">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/55 text-mint-600">
              <Icon name="leaf" size={18} />
            </span>
            <span className="chip bg-white/45 text-mint-600">Harian</span>
          </div>

          <h2 className="mt-5 text-lg font-extrabold text-ink">Nutrisi harian</h2>

          {calc ? (
            <>
              <p className="num mt-2 text-4xl font-extrabold tracking-[-0.05em] text-ink">
                {number.format(Math.round(calc.calories))}
                <span className="ml-1 text-sm font-bold text-ink/55">kcal</span>
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <Macro
                  label="Protein"
                  value={`${Math.round(calc.protein)} g`}
                  dot="bg-mint-500"
                />
                <Macro
                  label="Karbo"
                  value={`${Math.round(calc.macros.carbs)} g`}
                  dot="bg-butter-500"
                />
                <Macro
                  label="Lemak"
                  value={`${Math.round(calc.macros.fat)} g`}
                  dot="bg-peach-500"
                />
                <Macro
                  label="Air"
                  value={`${calc.water.toFixed(1)} L`}
                  dot="bg-sky-500"
                />
              </div>

              <Link
                href="/nutrition"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-ink underline decoration-white/70 decoration-2 underline-offset-4"
              >
                Atur nutrisi
                <Icon name="arrow-right" size={15} />
              </Link>
            </>
          ) : (
            <>
              <p className="mt-3 text-sm font-semibold leading-6 text-ink-soft/70">
                Lengkapi data tubuh untuk melihat target kalori dan makro harian.
              </p>
              <Link
                href="/nutrition"
                className="btn-primary mt-5 w-full bg-ink hover:bg-ink-soft"
              >
                Hitung nutrisi
                <Icon name="arrow-right" size={16} />
              </Link>
            </>
          )}
        </section>
      </div>
    </AppShell>
  );
}

function MiniStat({
  icon,
  tone,
  iconTone,
  label,
  value,
  sub,
}: {
  icon: IconName;
  tone: string;
  iconTone: string;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-ink-muted">{label}</p>
        <span className={`grid h-9 w-9 place-items-center rounded-full ${tone} ${iconTone}`}>
          <Icon name={icon} size={16} />
        </span>
      </div>
      <p className="num mt-4 text-2xl font-extrabold tracking-[-0.04em] text-ink">
        {value}
      </p>
      <p className="mt-1 text-[11px] font-semibold text-ink-muted">{sub}</p>
    </div>
  );
}

function ChartStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink-muted">
        {label}
      </p>
      <p className="num mt-1 text-base font-extrabold text-ink">{value}</p>
    </div>
  );
}

function Macro({
  label,
  value,
  dot,
}: {
  label: string;
  value: string;
  dot: string;
}) {
  return (
    <div className="rounded-2xl bg-white/45 p-3">
      <div className="flex items-center gap-1.5">
        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
        <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-ink/55">
          {label}
        </p>
      </div>
      <p className="num mt-1.5 text-sm font-extrabold text-ink">{value}</p>
    </div>
  );
}
