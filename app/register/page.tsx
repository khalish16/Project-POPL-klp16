'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AuthShell from '@/components/AuthShell';
import Icon from '@/components/Icon';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Gagal membuat akun.');
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Tidak dapat terhubung. Coba lagi sebentar.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell variant="register">
      <p className="eyebrow">Daftar</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">
        Mulai perjalananmu.
      </h1>
      <p className="mt-2 text-sm font-medium leading-6 text-ink-muted">
        Cukup satu akun untuk mulai mencatat workout dan nutrisi.
      </p>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-2xl bg-peach-50 px-4 py-3 text-sm font-semibold text-peach-600"
        >
          <Icon name="info" size={16} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={submit} className="mt-7 space-y-4">
        <div>
          <label className="label" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            className="input"
            minLength={3}
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            placeholder="Minimal 3 karakter"
            required
          />
        </div>

        <div>
          <label className="label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="input"
            type="password"
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            placeholder="Minimal 6 karakter"
            required
          />
        </div>

        <button className="btn-accent w-full" disabled={loading}>
          {loading ? 'Membuat akun...' : 'Buat akun gratis'}
          {!loading && <Icon name="arrow-right" size={17} />}
        </button>
      </form>

      <p className="mt-6 text-center text-sm font-medium text-ink-muted">
        Sudah punya akun?{' '}
        <Link
          href="/login"
          className="font-extrabold text-ink underline decoration-butter-300 decoration-2 underline-offset-4"
        >
          Masuk
        </Link>
      </p>

      <p className="mt-8 flex items-center justify-center gap-2 text-center text-[11px] font-semibold text-ink-muted/80">
        <Icon name="lock" size={13} />
        Password di-hash sebelum disimpan
      </p>
    </AuthShell>
  );
}
