'use client';

import { useEffect, useMemo, useState } from 'react';
import Icon from './Icon';
import WeightChart from './WeightChart';

type ProgressItem = {
  id: number;
  weight: number;
  bodyFat?: number | null;
  createdAt: string;
};

type Measurement = {
  id: number;
  chest?: number | null;
  waist?: number | null;
  arm?: number | null;
  thigh?: number | null;
  hip?: number | null;
  measuredAt: string;
};

type Photo = {
  id: number;
  path: string;
  caption?: string | null;
  createdAt: string;
};

type MeasurementForm = {
  chest: string;
  waist: string;
  arm: string;
  thigh: string;
  hip: string;
};

const emptyMeasurement: MeasurementForm = {
  chest: '',
  waist: '',
  arm: '',
  thigh: '',
  hip: '',
};

const measurementLabels: [keyof MeasurementForm, string][] = [
  ['chest', 'Dada'],
  ['waist', 'Pinggang'],
  ['arm', 'Lengan'],
  ['thigh', 'Paha'],
  ['hip', 'Pinggul'],
];

export default function ProgressClient() {
  const [data, setData] = useState<ProgressItem[]>([]);
  const [weight, setWeight] = useState('');
  const [bodyFat, setBodyFat] = useState('');
  const [targetWeight, setTargetWeight] = useState('');
  const [targetBodyFat, setTargetBodyFat] = useState('');

  const [measurements, setMeasurements] = useState<Measurement[]>([]);
  const [measurementForm, setMeasurementForm] =
    useState<MeasurementForm>(emptyMeasurement);

  const [photos, setPhotos] = useState<Photo[]>([]);

  const [progressError, setProgressError] = useState('');
  const [targetError, setTargetError] = useState('');
  const [measurementError, setMeasurementError] = useState('');
  const [photoError, setPhotoError] = useState('');

  const [savingProgress, setSavingProgress] = useState(false);
  const [savingTarget, setSavingTarget] = useState(false);
  const [savingMeasurement, setSavingMeasurement] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function loadProgress() {
    const response = await fetch('/api/progress');
    if (response.ok) setData(await response.json());
  }

  async function loadMeasurements() {
    const response = await fetch('/api/measurements');
    if (response.ok) setMeasurements(await response.json());
  }

  async function loadPhotos() {
    const response = await fetch('/api/photos');
    if (response.ok) setPhotos(await response.json());
  }

  async function loadProfile() {
    const response = await fetch('/api/profile');
    if (!response.ok) return;

    const profile = await response.json();
    if (profile) {
      setTargetWeight(profile.targetWeight ? String(profile.targetWeight) : '');
      setTargetBodyFat(
        profile.targetBodyFat ? String(profile.targetBodyFat) : ''
      );
    }
  }

  useEffect(() => {
    loadProgress();
    loadMeasurements();
    loadPhotos();
    loadProfile();
  }, []);

  async function addProgress() {
    setProgressError('');
    const value = Number(weight);

    if (!Number.isFinite(value) || value <= 0) {
      setProgressError('Masukkan berat badan yang valid.');
      return;
    }

    setSavingProgress(true);

    try {
      const response = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          weight: value,
          bodyFat: bodyFat ? Number(bodyFat) : undefined,
        }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setProgressError(result.message || 'Gagal menyimpan progress.');
        return;
      }

      setWeight('');
      setBodyFat('');
      await loadProgress();
    } catch {
      setProgressError('Tidak dapat terhubung. Coba lagi sebentar.');
    } finally {
      setSavingProgress(false);
    }
  }

  async function saveTarget() {
    setTargetError('');
    setSavingTarget(true);

    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetWeight: targetWeight ? Number(targetWeight) : null,
          targetBodyFat: targetBodyFat ? Number(targetBodyFat) : null,
        }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setTargetError(result.message || 'Gagal menyimpan target.');
        return;
      }

      await loadProfile();
    } catch {
      setTargetError('Tidak dapat terhubung. Coba lagi sebentar.');
    } finally {
      setSavingTarget(false);
    }
  }

  async function addMeasurement() {
    setMeasurementError('');
    const hasValue = Object.values(measurementForm).some(
      (value) => value.trim() !== ''
    );

    if (!hasValue) {
      setMeasurementError('Isi minimal satu ukuran tubuh.');
      return;
    }

    setSavingMeasurement(true);

    try {
      const payload = Object.fromEntries(
        Object.entries(measurementForm).map(([key, value]) => [
          key,
          value === '' ? null : Number(value),
        ])
      );

      const response = await fetch('/api/measurements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setMeasurementError(result.message || 'Gagal menyimpan ukuran tubuh.');
        return;
      }

      setMeasurementForm(emptyMeasurement);
      await loadMeasurements();
    } catch {
      setMeasurementError('Tidak dapat terhubung. Coba lagi sebentar.');
    } finally {
      setSavingMeasurement(false);
    }
  }

  async function uploadPhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    setPhotoError('');
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/photos', {
        method: 'POST',
        body: formData,
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setPhotoError(result.message || 'Gagal mengunggah foto.');
        return;
      }

      await loadPhotos();
    } catch {
      setPhotoError('Tidak dapat terhubung. Coba lagi sebentar.');
    } finally {
      setUploading(false);
      input.value = '';
    }
  }

  async function deletePhoto(id: number) {
    if (!window.confirm('Hapus foto progress ini?')) return;

    setPhotoError('');

    try {
      const response = await fetch(`/api/photos/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        setPhotoError(result.message || 'Gagal menghapus foto.');
        return;
      }

      await loadPhotos();
    } catch {
      setPhotoError('Tidak dapat terhubung. Coba lagi sebentar.');
    }
  }

  const latest = data.at(-1) ?? null;
  const first = data.at(0) ?? null;

  const target = targetWeight === '' ? null : Number(targetWeight);
  const targetPercent = useMemo(() => {
    if (
      target === null ||
      !first ||
      !latest ||
      first.weight === target ||
      !Number.isFinite(target)
    ) {
      return 0;
    }

    const percent =
      ((first.weight - latest.weight) / (first.weight - target)) * 100;
    return Math.round(Math.max(0, Math.min(100, percent)));
  }, [target, first, latest]);

  const delta =
    first && latest ? Number((latest.weight - first.weight).toFixed(1)) : null;

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-12">
        <section className="card card-pad lg:col-span-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="section-title">Weight trend</h2>
              <p className="muted mt-1">Perjalanan berat badanmu sejauh ini.</p>
            </div>
            <span className="chip-neutral">{data.length} catatan</span>
          </div>

          {data.length > 0 ? (
            <>
              <div className="mt-5">
                <WeightChart
                  labels={data.map((item) => formatShortDate(item.createdAt))}
                  data={data.map((item) => item.weight)}
                />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line/70 pt-5">
                <ChartStat
                  label="Pertama"
                  value={first ? `${first.weight} kg` : '—'}
                />
                <ChartStat
                  label="Terakhir"
                  value={latest ? `${latest.weight} kg` : '—'}
                />
                <ChartStat
                  label="Perubahan"
                  value={
                    delta === null
                      ? '—'
                      : `${delta > 0 ? '+' : ''}${delta.toFixed(1)} kg`
                  }
                />
              </div>
            </>
          ) : (
            <div className="mt-6 flex h-64 flex-col items-center justify-center rounded-[24px] bg-cream-50 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink-muted shadow-card">
                <Icon name="trend" size={22} />
              </span>
              <p className="mt-4 text-sm font-bold text-ink">
                Belum ada riwayat berat.
              </p>
              <p className="mt-1 text-xs font-medium text-ink-muted">
                Tambahkan catatan pertamamu di samping.
              </p>
            </div>
          )}
        </section>

        <section className="rounded-[28px] bg-mint-200 p-6 lg:col-span-4">
          <div className="flex items-center justify-between">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/55 text-mint-600">
              <Icon name="plus" size={19} />
            </span>
            <span className="chip bg-white/45 text-mint-600">Hari ini</span>
          </div>

          <h2 className="mt-5 text-xl font-extrabold tracking-[-0.02em] text-ink">
            Tambah progress
          </h2>
          <p className="mt-1 text-xs font-semibold leading-5 text-ink-soft/65">
            Catat berat dan body fat terbaru.
          </p>

          {progressError && <InlineError message={progressError} />}

          <div className="mt-5 space-y-3">
            <div>
              <label className="label text-ink-soft" htmlFor="new-weight">
                Berat (kg)
              </label>
              <input
                id="new-weight"
                className="input border-white/70 bg-white/80"
                type="number"
                step="0.1"
                value={weight}
                onChange={(event) => setWeight(event.target.value)}
                placeholder="78.5"
              />
            </div>
            <div>
              <label className="label text-ink-soft" htmlFor="new-bodyfat">
                Body fat (%)
              </label>
              <input
                id="new-bodyfat"
                className="input border-white/70 bg-white/80"
                type="number"
                step="0.1"
                value={bodyFat}
                onChange={(event) => setBodyFat(event.target.value)}
                placeholder="18.5"
              />
            </div>
          </div>

          <button
            className="btn-primary mt-4 w-full bg-ink hover:bg-ink-soft"
            onClick={addProgress}
            disabled={savingProgress}
          >
            {savingProgress ? 'Menyimpan...' : 'Simpan progress'}
            {!savingProgress && <Icon name="arrow-right" size={16} />}
          </button>
        </section>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <section className="rounded-[28px] bg-butter-100 p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="eyebrow text-butter-600">Target status</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-ink">
                Ke mana kamu menuju?
              </h2>
            </div>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/70 text-butter-600">
              <Icon name="target" size={18} />
            </span>
          </div>

          {targetError && <InlineError message={targetError} />}

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label text-ink-soft" htmlFor="target-weight">
                Target berat (kg)
              </label>
              <input
                id="target-weight"
                className="input border-white/70 bg-white/80"
                type="number"
                step="0.1"
                value={targetWeight}
                onChange={(event) => setTargetWeight(event.target.value)}
                placeholder="70"
              />
            </div>
            <div>
              <label className="label text-ink-soft" htmlFor="target-fat">
                Target body fat (%)
              </label>
              <input
                id="target-fat"
                className="input border-white/70 bg-white/80"
                type="number"
                step="0.1"
                value={targetBodyFat}
                onChange={(event) => setTargetBodyFat(event.target.value)}
                placeholder="15"
              />
            </div>
          </div>

          <button
            className="btn-primary mt-4 w-full bg-ink hover:bg-ink-soft"
            onClick={saveTarget}
            disabled={savingTarget}
          >
            {savingTarget ? 'Menyimpan...' : 'Update target'}
            {!savingTarget && <Icon name="check" size={16} />}
          </button>

          <div className="mt-5 border-t border-ink/10 pt-4">
            <div className="flex items-center justify-between text-xs font-bold text-ink-soft/70">
              <span>Progres menuju target</span>
              <span className="num">{target !== null ? `${targetPercent}%` : '—'}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/60">
              <div
                className="h-full rounded-full bg-ink transition-[width] duration-500"
                style={{ width: `${targetPercent}%` }}
              />
            </div>
            <p className="mt-3 text-xs font-semibold leading-5 text-ink-soft/65">
              {target !== null && latest
                ? `Berat terakhir ${latest.weight} kg · target ${target} kg`
                : 'Isi target dan catat berat untuk melihat progres.'}
            </p>
          </div>
        </section>

        <section className="card card-pad lg:col-span-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="section-title">Body measurements</h2>
              <p className="muted mt-1">Ukuran tubuh dalam sentimeter.</p>
            </div>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-sky-100 text-sky-600">
              <Icon name="scale" size={18} />
            </span>
          </div>

          {measurementError && <InlineError message={measurementError} />}

          <div className="mt-5 grid gap-2.5 sm:grid-cols-5">
            {measurementLabels.map(([key, label]) => (
              <div key={key}>
                <label className="label text-[11px]" htmlFor={`m-${key}`}>
                  {label}
                </label>
                <input
                  id={`m-${key}`}
                  className="input px-3 py-2.5"
                  type="number"
                  step="0.1"
                  placeholder="cm"
                  value={measurementForm[key]}
                  onChange={(event) =>
                    setMeasurementForm({
                      ...measurementForm,
                      [key]: event.target.value,
                    })
                  }
                />
              </div>
            ))}
          </div>

          <button
            className="btn-secondary mt-4"
            onClick={addMeasurement}
            disabled={savingMeasurement}
          >
            <Icon name="plus" size={15} />
            {savingMeasurement ? 'Menyimpan...' : 'Tambah data'}
          </button>

          <div className="mt-5 space-y-2">
            {measurements.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-cream-50 px-4 py-3 text-xs font-semibold text-ink-soft"
              >
                <span className="inline-flex items-center gap-1.5 font-extrabold text-ink">
                  <Icon name="calendar" size={13} className="text-ink-muted" />
                  {formatShortDate(item.measuredAt)}
                </span>
                {measurementLabels.map(([key, label]) =>
                  item[key] != null ? (
                    <span key={key} className="text-ink-muted">
                      {label}{' '}
                      <span className="font-extrabold text-ink-soft">
                        {item[key]} cm
                      </span>
                    </span>
                  ) : null
                )}
              </div>
            ))}

            {measurements.length === 0 && (
              <p className="rounded-2xl bg-cream-50 px-4 py-6 text-center text-xs font-medium text-ink-muted">
                Belum ada data ukuran tubuh.
              </p>
            )}
          </div>
        </section>
      </div>

      <section className="card card-pad mt-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="section-title">Foto progress</h2>
            <p className="muted mt-1">
              Dokumentasikan perubahan yang tidak terlihat di timbangan.
            </p>
          </div>

          <label className="btn-secondary cursor-pointer self-start">
            <Icon name="camera" size={16} />
            {uploading ? 'Mengunggah...' : 'Upload foto'}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={uploadPhoto}
              disabled={uploading}
            />
          </label>
        </div>

        {photoError && <InlineError message={photoError} />}

        {photos.length > 0 ? (
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {photos.map((photo) => (
              <div key={photo.id} className="photo-tile group aspect-square">
                <img
                  src={photo.path}
                  alt={`Foto progress ${formatShortDate(photo.createdAt)}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <button
                  type="button"
                  onClick={() => deletePhoto(photo.id)}
                  aria-label="Hapus foto"
                  className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/85 text-ink-muted opacity-100 shadow-card backdrop-blur transition hover:text-peach-600 sm:opacity-0 sm:group-hover:opacity-100"
                >
                  <Icon name="trash" size={14} />
                </button>
                <span className="absolute bottom-2 left-2 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-extrabold text-ink-soft backdrop-blur">
                  {formatShortDate(photo.createdAt)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center justify-center rounded-[24px] border border-dashed border-line bg-cream-50 py-12 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink-muted shadow-card">
              <Icon name="camera" size={22} />
            </span>
            <p className="mt-4 text-sm font-bold text-ink">Belum ada foto.</p>
            <p className="mt-1 text-xs font-medium text-ink-muted">
              Upload foto pertamamu sebagai dokumentasi perjalanan.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function InlineError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="mt-4 flex items-start gap-2 rounded-2xl bg-peach-50 px-3.5 py-2.5 text-xs font-semibold text-peach-600"
    >
      <Icon name="info" size={14} className="mt-0.5 shrink-0" />
      {message}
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

function formatShortDate(value: string) {
  return new Date(value).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
  });
}
