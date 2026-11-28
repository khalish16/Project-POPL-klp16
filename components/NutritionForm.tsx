'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from './Icon';

type FormState = {
  age: string;
  gender: string;
  height: string;
  weight: string;
  activityLevel: string;
  goal: string;
};

type NutritionResult = {
  bmi: number;
  category: string;
  description: string;
  bmr: number;
  tdee: number;
  calories: number;
  protein: number;
  macros: { protein: number; fat: number; carbs: number };
  water: number;
};

const activities = [
  ['SANGAT_RENDAH', 'Sangat rendah — jarang bergerak'],
  ['RINGAN', 'Ringan — olahraga 1–3 hari/minggu'],
  ['SEDANG', 'Sedang — olahraga 3–5 hari/minggu'],
  ['TINGGI', 'Tinggi — olahraga 6–7 hari/minggu'],
  ['SANGAT_TINGGI', 'Sangat tinggi — latihan intens setiap hari'],
];

const goals = [
  { value: 'CUTTING', label: 'Cutting', text: 'Turunkan lemak' },
  { value: 'MAINTAIN', label: 'Maintain', text: 'Jaga berat' },
  { value: 'BULKING', label: 'Bulking', text: 'Naik massa' },
];

const defaultForm: FormState = {
  age: '',
  gender: 'PRIA',
  height: '',
  weight: '',
  activityLevel: 'SEDANG',
  goal: 'MAINTAIN',
};

export default function NutritionForm({
  initial,
  initialResult,
}: {
  initial: FormState | null;
  initialResult: NutritionResult | null;
}) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initial ?? defaultForm);
  const [result, setResult] = useState<NutritionResult | null>(initialResult);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function change(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/nutrition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
          height: Number(form.height),
          weight: Number(form.weight),
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Gagal menyimpan data nutrisi.');
        return;
      }

      setResult(data.result);
      router.refresh();
    } catch {
      setError('Tidak dapat terhubung. Coba lagi sebentar.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.02fr_0.98fr]">
      <form onSubmit={submit} className="card card-pad">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Profil tubuh</p>
            <h2 className="section-title mt-2">Data untuk hitunganmu</h2>
          </div>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-sky-100 text-sky-600">
            <Icon name="user" size={19} />
          </span>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2 rounded-2xl bg-peach-50 px-4 py-3 text-sm font-semibold text-peach-600"
          >
            <Icon name="info" size={16} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        <div className="mt-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="label" htmlFor="age">
                Umur
              </label>
              <input
                id="age"
                className="input"
                type="number"
                name="age"
                value={form.age}
                onChange={change}
                required
                min="1"
                max="120"
                placeholder="24"
              />
            </div>
            <div>
              <label className="label" htmlFor="height">
                Tinggi (cm)
              </label>
              <input
                id="height"
                className="input"
                type="number"
                name="height"
                value={form.height}
                onChange={change}
                required
                min="1"
                placeholder="170"
              />
            </div>
            <div>
              <label className="label" htmlFor="weight">
                Berat (kg)
              </label>
              <input
                id="weight"
                className="input"
                type="number"
                name="weight"
                value={form.weight}
                onChange={change}
                required
                min="1"
                step="0.1"
                placeholder="70"
              />
            </div>
          </div>

          <div>
            <span className="label">Jenis kelamin</span>
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-cream-50 p-1.5">
              {[
                ['PRIA', 'Pria'],
                ['WANITA', 'Wanita'],
              ].map(([value, label]) => {
                const active = form.gender === value;
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setForm({ ...form, gender: value })}
                    className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                      active
                        ? 'bg-ink text-white shadow-card'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="label" htmlFor="activityLevel">
              Tingkat aktivitas
            </label>
            <div className="relative">
              <select
                id="activityLevel"
                className="input appearance-none pr-10"
                name="activityLevel"
                value={form.activityLevel}
                onChange={change}
              >
                {activities.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <Icon
                name="chevron-down"
                size={16}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted"
              />
            </div>
          </div>

          <div>
            <span className="label">Goal</span>
            <div className="grid gap-2 sm:grid-cols-3">
              {goals.map((goal) => {
                const active = form.goal === goal.value;
                return (
                  <button
                    key={goal.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setForm({ ...form, goal: goal.value })}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? 'border-butter-300 bg-butter-100'
                        : 'border-line bg-cream-50 hover:border-ink/10'
                    }`}
                  >
                    <span className="block text-sm font-extrabold text-ink">
                      {goal.label}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-semibold text-ink-muted">
                      {goal.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl bg-cream-50 px-4 py-3 text-xs font-semibold leading-5 text-ink-muted">
            <Icon name="info" size={15} className="mt-0.5 shrink-0" />
            Data ini disimpan ke profil nutrisimu dan dipakai untuk menghitung
            BMI, BMR, TDEE, target kalori, serta makro.
          </div>

          <button className="btn-accent w-full" disabled={loading}>
            {loading ? 'Menyimpan...' : 'Simpan & hitung'}
            {!loading && <Icon name="sparkles" size={17} />}
          </button>
        </div>
      </form>

      <div className="space-y-5">
        <ResultCard data={result} />
        <div className="rounded-[28px] bg-butter-100 p-6">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-butter-600">
              <Icon name="sparkles" size={16} />
            </span>
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-butter-600">
              Catatan kecil
            </p>
          </div>
          <p className="mt-4 text-sm font-bold leading-6 text-ink">
            Angka ini adalah panduan awal, bukan aturan kaku.
          </p>
          <p className="mt-1 text-xs font-medium leading-5 text-ink-soft/70">
            Perbarui berat badan setiap 2–4 minggu agar target tetap relevan
            dengan kondisimu.
          </p>
        </div>
      </div>
    </div>
  );
}

function ResultCard({ data }: { data: NutritionResult | null }) {
  if (!data) {
    return (
      <div className="card flex min-h-[420px] flex-col items-center justify-center p-8 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-mint-100 text-mint-600">
          <Icon name="leaf" size={28} />
        </span>
        <h2 className="mt-5 text-xl font-extrabold text-ink">
          Hasilmu akan muncul di sini
        </h2>
        <p className="mt-2 max-w-xs text-sm font-medium leading-6 text-ink-muted">
          Isi data tubuh di samping. GymTrack akan menghitung BMI, BMR, TDEE,
          kalori, makro, dan kebutuhan airmu.
        </p>
      </div>
    );
  }

  const bmiPosition = Math.max(0, Math.min(100, ((data.bmi - 15) / 20) * 100));
  const proteinPercent = Math.max(
    0,
    Math.min(100, ((data.protein * 4) / data.calories) * 100)
  );
  const carbPercent = Math.max(
    0,
    Math.min(100, ((data.macros.carbs * 4) / data.calories) * 100)
  );
  const fatPercent = Math.max(
    0,
    Math.min(100, ((data.macros.fat * 9) / data.calories) * 100)
  );

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-[32px] bg-sky-200 p-6 shadow-card">
        <div
          aria-hidden
          className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/25"
        />

        <div className="relative flex items-start justify-between gap-3">
          <span className="chip bg-white/50 text-sky-600">
            <Icon name="activity" size={13} />
            Hasil
          </span>
          <span className="chip bg-white/55 text-ink-soft">{data.category}</span>
        </div>

        <div className="relative mt-5">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-sky-600/80">
            Body Mass Index
          </p>
          <p className="num mt-1 text-6xl font-extrabold tracking-[-0.07em] text-ink">
            {data.bmi.toFixed(1)}
          </p>
          <p className="mt-2 max-w-xs text-sm font-semibold leading-6 text-ink-soft/70">
            {data.description}
          </p>
        </div>

        <div className="relative mt-6">
          <div className="relative h-2.5 rounded-full bg-gradient-to-r from-sky-500 via-mint-500 via-50% to-peach-500">
            <span
              className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-ink shadow-card"
              style={{ left: `${bmiPosition}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[9px] font-extrabold uppercase tracking-[0.08em] text-ink/45">
            <span>Kurus</span>
            <span>Normal</span>
            <span>Overweight</span>
            <span>Obesitas</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ResultTile label="BMR" value={Math.round(data.bmr)} unit="kcal" tone="bg-mint-100" />
        <ResultTile label="TDEE" value={Math.round(data.tdee)} unit="kcal" tone="bg-sky-100" />
        <ResultTile
          label="Target kalori"
          value={Math.round(data.calories)}
          unit="kcal"
          tone="bg-butter-100"
        />
        <ResultTile
          label="Protein"
          value={Math.round(data.protein)}
          unit="g"
          tone="bg-peach-100"
        />
      </div>

      <div className="card card-pad">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="section-title">Target makro</h3>
            <p className="muted mt-1">Pembagian kalori harian</p>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-mint-100 text-mint-600">
            <Icon name="utensils" size={18} />
          </span>
        </div>

        <div className="mt-5 space-y-4">
          <MacroBar
            label="Protein"
            value={Math.round(data.macros.protein)}
            percent={proteinPercent}
            color="bg-mint-500"
            track="bg-mint-100"
          />
          <MacroBar
            label="Karbohidrat"
            value={Math.round(data.macros.carbs)}
            percent={carbPercent}
            color="bg-butter-500"
            track="bg-butter-100"
          />
          <MacroBar
            label="Lemak"
            value={Math.round(data.macros.fat)}
            percent={fatPercent}
            color="bg-peach-500"
            track="bg-peach-100"
          />
        </div>

        <div className="mt-5 flex items-center justify-between rounded-2xl bg-sky-50 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-sky-600">
              <Icon name="droplet" size={15} />
            </span>
            <div>
              <p className="text-xs font-bold text-ink">Kebutuhan air</p>
              <p className="text-[10px] font-semibold text-ink-muted">
                Estimasi harian
              </p>
            </div>
          </div>
          <p className="num text-lg font-extrabold text-ink">
            {data.water.toFixed(1)} L
          </p>
        </div>
      </div>
    </div>
  );
}

function ResultTile({
  label,
  value,
  unit,
  tone,
}: {
  label: string;
  value: number;
  unit: string;
  tone: string;
}) {
  return (
    <div className={`rounded-[24px] p-4 ${tone}`}>
      <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink/55">
        {label}
      </p>
      <p className="num mt-1.5 text-2xl font-extrabold tracking-[-0.04em] text-ink">
        {value}
        <span className="ml-1 text-[11px] font-bold text-ink/50">{unit}</span>
      </p>
    </div>
  );
}

function MacroBar({
  label,
  value,
  percent,
  color,
  track,
}: {
  label: string;
  value: number;
  percent: number;
  color: string;
  track: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs font-bold">
        <span className="text-ink-soft">{label}</span>
        <span className="num text-ink">
          {value} g
          <span className="ml-1.5 text-[10px] font-semibold text-ink-muted">
            {Math.round(percent)}%
          </span>
        </span>
      </div>
      <div className={`mt-1.5 h-2 overflow-hidden rounded-full ${track}`}>
        <div
          className={`h-full rounded-full ${color} transition-[width] duration-500`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
