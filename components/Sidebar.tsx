'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import Icon, { type IconName } from './Icon';
import Logo from './Logo';

const menus: { href: string; label: string; icon: IconName }[] = [
  { href: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { href: '/workout', label: 'Workout', icon: 'dumbbell' },
  { href: '/nutrition', label: 'Nutrition', icon: 'leaf' },
  { href: '/progress', label: 'Progress', icon: 'trend' },
];

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="mt-8 space-y-1.5" aria-label="Navigasi utama">
      {menus.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-bold transition ${
              active
                ? 'bg-mint-100 text-ink'
                : 'text-ink-soft hover:bg-cream-50 hover:text-ink'
            }`}
          >
            <span
              className={`grid h-9 w-9 place-items-center rounded-full transition ${
                active
                  ? 'bg-white text-ink shadow-card'
                  : 'bg-cream-50 text-ink-muted group-hover:bg-white group-hover:text-ink'
              }`}
            >
              <Icon name={item.icon} size={17} />
            </span>
            {item.label}
            {active && (
              <span className="ml-auto h-1.5 w-1.5 rounded-full bg-mint-500" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarContent({
  user,
  onNavigate,
  onLogout,
}: {
  user?: string;
  onNavigate?: () => void;
  onLogout: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <Logo />

      <NavItems onNavigate={onNavigate} />

      <div className="mt-auto space-y-3 pt-8">
        <div className="rounded-[24px] bg-butter-100 p-4">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-butter-600">
              <Icon name="sparkles" size={15} />
            </span>
            <p className="text-xs font-extrabold uppercase tracking-[0.1em] text-butter-600">
              Daily tip
            </p>
          </div>
          <p className="mt-3 text-sm font-bold leading-5 text-ink">
            Konsisten lebih penting daripada sempurna.
          </p>
          <p className="mt-1 text-xs font-medium leading-5 text-ink-soft/70">
            Catat satu set hari ini, sekecil apa pun.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-cream-50 p-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-mint-200 text-sm font-extrabold text-mint-600">
            {user?.slice(0, 1).toUpperCase() || 'G'}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-ink">
              {user || 'GymTrack member'}
            </p>
            <p className="text-[11px] font-semibold text-ink-muted">
              Personal account
            </p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            aria-label="Keluar dari akun"
            className="grid h-9 w-9 place-items-center rounded-full text-ink-muted transition hover:bg-white hover:text-peach-600"
          >
            <Icon name="logout" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ user }: { user?: string }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  }

  return (
    <>
      <aside className="fixed bottom-4 left-4 top-4 z-40 hidden w-[272px] flex-col rounded-[32px] bg-white p-5 shadow-soft md:flex">
        <SidebarContent user={user} onLogout={logout} />
      </aside>

      <div className="fixed inset-x-3 top-3 z-40 flex items-center justify-between rounded-full bg-white/90 px-4 py-2.5 shadow-soft backdrop-blur md:hidden">
        <Logo />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Buka menu"
          className="icon-btn"
        >
          <Icon name="menu" size={19} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/20 backdrop-blur-sm"
          />
          <aside className="absolute bottom-3 left-3 top-3 w-[min(20rem,calc(100vw-1.5rem))] rounded-[32px] bg-white p-5 shadow-lift">
            <div className="mb-2 flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
                className="icon-btn"
              >
                <Icon name="x" size={18} />
              </button>
            </div>
            <SidebarContent
              user={user}
              onNavigate={() => setOpen(false)}
              onLogout={logout}
            />
          </aside>
        </div>
      )}
    </>
  );
}
