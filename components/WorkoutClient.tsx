'use client';

import { useEffect, useMemo, useState } from 'react';
import AppShell from './AppShell';
import Icon from './Icon';

type WorkoutSet = {
  id: number;
  weight: number;
  reps: number;
  note?: string | null;
};

type ExerciseItem = {
  id: number;
  name: string;
  sets: WorkoutSet[];
};

type WorkoutItem = {
  id: number;
  name: string;
  status: string;
  startedAt?: string | null;
  createdAt: string;
  exercises?: ExerciseItem[];
};

const quickNames = ['Push Day', 'Pull Day', 'Leg Day', 'Full Body'];

export default function WorkoutClient({ username }: { username: string }) {
  const [active, setActive] = useState<WorkoutItem | null>(null);
  const [history, setHistory] = useState<WorkoutItem[]>([]);
  const [name, setName] = useState('Workout Saya');
  const [exercise, setExercise] = useState('');
  const [loading, setLoading] = useState(false);
  const [tick, setTick] = useState(0);

  async function load() {
    const response = await fetch('/api/workouts');
    if (!response.ok) return;

    const data = await response.json();
    setActive(data.active);
    setHistory(data.history ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setTick((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const elapsed = useMemo(() => {
    if (!active?.startedAt) return '00:00';

    const seconds = Math.max(
      0,
      Math.floor((Date.now() - new Date(active.startedAt).getTime()) / 1000)
    );
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`;
  }, [active, tick]);

  async function api(
    url: string,
    body?: unknown,
    method: string = 'POST'
  ): Promise<boolean> {
    setLoading(true);

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        alert(data.message || 'Terjadi kesalahan.');
        return false;
      }

      await load();
      return true;
    } catch {
      alert('Tidak dapat terhubung. Coba lagi sebentar.');
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function addExercise() {
    if (!exercise.trim() || !active) return;

    const success = await api('/api/exercises', {
      workoutId: active.id,
      name: exercise.trim(),
    });

    if (success) setExercise('');
  }

  const totalSets =
    active?.exercises?.reduce((total, item) => total + item.sets.length, 0) ?? 0;

  return (
    <AppShell
      title="Workout"
      subtitle="Catat sesi, set, dan volume latihanmu tanpa mengganggu ritme."
      user={username}
    >
      {!active ? (
        <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <section className="card card-pad">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Sesi baru</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-ink">
                  Siap mulai sesi baru?
                </h2>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-mint-100 text-mint-600">
                <Icon name="dumbbell" size={19} />
              </span>
            </div>

            <p className="muted mt-3 max-w-lg">
              Satu sesi bisa berisi beberapa exercise. Timer akan berjalan
              otomatis setelah kamu memulai.
            </p>

            <div className="mt-6">
              <label className="label" htmlFor="workout-name">
                Nama workout
              </label>
              <input
                id="workout-name"
                className="input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="mis. Push Day"
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {quickNames.map((quickName) => (
                <button
                  key={quickName}
                  type="button"
                  onClick={() => setName(quickName)}
                  className={`rounded-full px-3.5 py-2 text-xs font-bold transition ${
                    name === quickName
                      ? 'bg-ink text-white'
                      : 'bg-cream-50 text-ink-muted hover:bg-cream-100 hover:text-ink'
                  }`}
                >
                  {quickName}
                </button>
              ))}
            </div>

            <button
              className="btn-accent mt-6 w-full"
              onClick={() => api('/api/workouts', { name })}
              disabled={loading}
            >
              {loading ? 'Memulai...' : 'Mulai workout'}
              {!loading && <Icon name="play" size={16} />}
            </button>

            <p className="mt-3 text-center text-[11px] font-semibold text-ink-muted">
              Kamu bisa menambahkan exercise setelah sesi dimulai.
            </p>
          </section>

          <aside className="rounded-[28px] bg-sky-200 p-6">
            <div className="flex items-center justify-between">
              <span className="chip bg-white/50 text-sky-600">Sebelum mulai</span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/55 text-ink">
                <Icon name="sparkles" size={17} />
              </span>
            </div>

            <h2 className="mt-5 text-xl font-extrabold tracking-[-0.02em] text-ink">
              Tiga hal kecil yang membantu
            </h2>

            <ul className="mt-4 space-y-3">
              {[
                'Tentukan fokus sesi: push, pull, atau legs.',
                'Catat set pertama, sekecil apa pun.',
                'Selesaikan sesi agar riwayatmu rapi.',
              ].map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2.5 rounded-2xl bg-white/45 px-3.5 py-3 text-sm font-semibold leading-5 text-ink-soft"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-sky-600">
                    <Icon name="check" size={11} strokeWidth={2.5} />
                  </span>
                  {tip}
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-[24px] bg-ink p-4 text-white">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-butter-200">
                Reminder
              </p>
              <p className="mt-2 text-sm font-bold leading-5">
                Konsisten lebih penting daripada beban yang sempurna.
              </p>
            </div>
          </aside>
        </div>
      ) : (
        <div className="space-y-5">
          <section className="relative overflow-hidden rounded-[32px] bg-sky-200 p-6 shadow-card sm:p-8">
            <div
              aria-hidden
              className="absolute -right-12 -top-14 h-56 w-56 rounded-full bg-white/25"
            />
            <div
              aria-hidden
              className="absolute -bottom-20 left-1/4 h-44 w-44 rounded-full bg-white/20"
            />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="chip bg-white/50 text-sky-600">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-600" />
                  Workout aktif
                </span>

                <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.045em] text-ink">
                  {active.name}
                </h2>

                <p className="num mt-2 text-5xl font-extrabold tracking-[-0.04em] text-ink">
                  {elapsed}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-bold text-ink-soft/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="dumbbell" size={14} />
                    {active.exercises?.length ?? 0} exercise
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="check" size={14} />
                    {totalSets} set tercatat
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:w-44">
                <button
                  className="btn-primary bg-ink hover:bg-ink-soft"
                  onClick={() => api(`/api/workouts/${active.id}/finish`)}
                  disabled={loading}
                >
                  <Icon name="check" size={16} />
                  Selesai
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => api(`/api/workouts/${active.id}/cancel`)}
                  disabled={loading}
                >
                  <Icon name="x" size={16} />
                  Batalkan
                </button>
              </div>
            </div>
          </section>

          <section className="card card-pad">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="section-title">Exercise</h2>
                <p className="muted mt-1">Tambahkan gerakan, lalu catat setmu.</p>
              </div>
              <span className="chip-neutral">
                {active.exercises?.length ?? 0} gerakan
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 rounded-[22px] bg-cream-50 p-3 sm:flex-row">
              <input
                className="input bg-white"
                value={exercise}
                onChange={(event) => setExercise(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') addExercise();
                }}
                placeholder="Nama exercise, mis. Bench Press"
              />
              <button
                className="btn-primary shrink-0 px-5"
                onClick={addExercise}
                disabled={loading || !exercise.trim()}
              >
                <Icon name="plus" size={16} />
                Tambah
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {active.exercises?.map((item, index) => (
                <Exercise
                  key={item.id}
                  ex={item}
                  index={index}
                  api={api}
                  loading={loading}
                />
              ))}
            </div>

            {!active.exercises?.length && (
              <div className="mt-5 flex flex-col items-center justify-center rounded-[24px] bg-cream-50 py-12 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink-muted shadow-card">
                  <Icon name="dumbbell" size={22} />
                </span>
                <p className="mt-4 text-sm font-bold text-ink">
                  Belum ada exercise.
                </p>
                <p className="mt-1 text-xs font-medium text-ink-muted">
                  Tambahkan gerakan pertama untuk memulai.
                </p>
              </div>
            )}
          </section>
        </div>
      )}

      <section className="mt-6">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Riwayat workout</h2>
            <p className="muted mt-1">Sesi yang sudah selesai atau dibatalkan.</p>
          </div>
          <span className="chip-neutral">{history.length} sesi</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {history
            .filter((item) => item.status !== 'AKTIF')
            .slice(0, 8)
            .map((item) => {
              const setCount =
                item.exercises?.reduce(
                  (total, exercise) => total + exercise.sets.length,
                  0
                ) ?? 0;
              const tone =
                item.status === 'SELESAI' ? 'bg-mint-100' : 'bg-peach-100';
              const iconColor =
                item.status === 'SELESAI' ? 'text-mint-600' : 'text-peach-600';

              return (
                <article
                  key={item.id}
                  className="card flex items-center gap-3.5 p-4"
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${tone} ${iconColor}`}
                  >
                    <Icon
                      name={item.status === 'SELESAI' ? 'check' : 'x'}
                      size={17}
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-extrabold text-ink">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-ink-muted">
                      {formatDate(item.createdAt)} · {item.exercises?.length ?? 0}{' '}
                      exercise · {setCount} set
                    </p>
                  </div>

                  <span
                    className={
                      item.status === 'SELESAI' ? 'chip-mint' : 'chip-peach'
                    }
                  >
                    {item.status}
                  </span>
                </article>
              );
            })}
        </div>

        {!history.some((item) => item.status !== 'AKTIF') && (
          <div className="card flex flex-col items-center justify-center py-12 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-cream-50 text-ink-muted">
              <Icon name="clock" size={22} />
            </span>
            <p className="mt-4 text-sm font-bold text-ink">
              Belum ada riwayat workout.
            </p>
            <p className="mt-1 text-xs font-medium text-ink-muted">
              Selesaikan sesi pertamamu untuk melihatnya di sini.
            </p>
          </div>
        )}
      </section>
    </AppShell>
  );
}

function Exercise({
  ex,
  index,
  api,
  loading,
}: {
  ex: ExerciseItem;
  index: number;
  api: (url: string, body?: unknown, method?: string) => Promise<boolean>;
  loading: boolean;
}) {
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [note, setNote] = useState('');

  async function addSet() {
    if (!weight || !reps) return;

    const success = await api('/api/sets', {
      exerciseId: ex.id,
      weight: Number(weight),
      reps: Number(reps),
      note,
    });

    if (success) {
      setWeight('');
      setReps('');
      setNote('');
    }
  }

  async function deleteSet(id: number) {
    await api(`/api/sets/${id}`, undefined, 'DELETE');
  }

  const volume = ex.sets.reduce(
    (total, item) => total + item.weight * item.reps,
    0
  );

  return (
    <div className="rounded-[24px] border border-line/70 bg-cream-50/60 p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-xs font-extrabold text-ink shadow-card">
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-extrabold text-ink">{ex.name}</h3>
          <p className="mt-0.5 text-[11px] font-semibold text-ink-muted">
            {ex.sets.length} set · Volume {volume.toFixed(0)} kg
          </p>
        </div>

        <span className="chip-neutral hidden sm:inline-flex">
          {ex.sets.length} set
        </span>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_1fr_1.3fr_auto]">
        <input
          className="input bg-white py-2.5"
          type="number"
          placeholder="Berat kg"
          value={weight}
          onChange={(event) => setWeight(event.target.value)}
          aria-label={`Berat set ${ex.name}`}
        />
        <input
          className="input bg-white py-2.5"
          type="number"
          placeholder="Repetisi"
          value={reps}
          onChange={(event) => setReps(event.target.value)}
          aria-label={`Repetisi set ${ex.name}`}
        />
        <input
          className="input bg-white py-2.5"
          placeholder="Catatan (opsional)"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          aria-label={`Catatan set ${ex.name}`}
        />
        <button
          className="btn-primary px-4 py-2.5"
          onClick={addSet}
          disabled={loading || !weight || !reps}
        >
          <Icon name="plus" size={15} />
          Set
        </button>
      </div>

      {ex.sets.length > 0 && (
        <div className="mt-3 space-y-1.5">
          {ex.sets.map((item, setIndex) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl bg-white px-3 py-2 text-sm"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cream-50 text-[10px] font-extrabold text-ink-muted">
                {setIndex + 1}
              </span>
              <span className="font-bold text-ink">
                {item.weight} kg × {item.reps}
              </span>
              {item.note && (
                <span className="hidden truncate text-xs font-medium text-ink-muted sm:block">
                  {item.note}
                </span>
              )}
              <button
                className="ml-auto grid h-7 w-7 place-items-center rounded-full text-ink-muted transition hover:bg-peach-50 hover:text-peach-600"
                onClick={() => deleteSet(item.id)}
                aria-label={`Hapus set ${setIndex + 1}`}
              >
                <Icon name="trash" size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
