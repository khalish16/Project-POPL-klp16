import Icon from './Icon';
import Sidebar from './Sidebar';

export default function AppShell({
  children,
  title,
  subtitle,
  user,
  actions,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  user?: string;
  actions?: React.ReactNode;
}) {
  const today = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar user={user} />

      <main className="md:pl-[304px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 pb-14 pt-24 sm:px-6 md:px-8 md:pt-10">
          <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-2 flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-mint-500" />
                GymTrack
              </p>
              <h1 className="page-title">{title}</h1>
              {subtitle && <p className="muted mt-2 max-w-2xl">{subtitle}</p>}
            </div>

            <div className="flex items-center gap-2.5">
              {actions}
              <div className="hidden items-center gap-2 rounded-full border border-white bg-white/70 px-4 py-2.5 text-xs font-bold text-ink-muted shadow-card sm:flex">
                <Icon name="calendar" size={15} />
                <span suppressHydrationWarning>{today}</span>
              </div>
              {user && (
                <div
                  className="grid h-11 w-11 place-items-center rounded-full bg-mint-200 text-sm font-extrabold text-mint-600"
                  title={user}
                >
                  {user.slice(0, 1).toUpperCase()}
                </div>
              )}
            </div>
          </header>

          {children}
        </div>
      </main>
    </div>
  );
}
