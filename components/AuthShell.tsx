import Link from 'next/link';
import Icon from './Icon';
import Logo from './Logo';
import ProgressRing from './ProgressRing';

export default function AuthShell({
  variant,
  children,
}: {
  variant: 'login' | 'register';
  children: React.ReactNode;
}) {
  const isLogin = variant === 'login';

  return (
    <main className="relative min-h-screen overflow-hidden bg-cream px-4 py-5 sm:px-6 sm:py-8">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-blob absolute -left-24 top-10 h-80 w-80 rounded-full bg-sky-200/55" />
        <div className="bg-blob absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-mint-200/55" />
        <div className="bg-blob absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-butter-200/40" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-5xl items-center">
        <div className="grid w-full overflow-hidden rounded-[36px] bg-white shadow-soft lg:grid-cols-[1.02fr_0.98fr]">
          <aside
            className={`relative hidden overflow-hidden p-10 lg:flex lg:flex-col ${
              isLogin ? 'bg-sky-200' : 'bg-mint-200'
            }`}
          >
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/30 blur-2xl"
            />
            <div
              aria-hidden
              className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/25 blur-2xl"
            />

            <Link href="/" className="relative w-fit" aria-label="GymTrack home">
              <Logo />
            </Link>

            <div className="relative mt-16">
              <span className="chip bg-white/50 text-ink-soft">
                <Icon name={isLogin ? 'activity' : 'sparkles'} size={13} />
                {isLogin ? 'Health tracker' : 'Mulai gratis'}
              </span>
              <h2 className="mt-5 max-w-sm text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] text-ink">
                {isLogin
                  ? 'Lanjutkan ritme sehatmu.'
                  : 'Mulai dari satu langkah kecil.'}
              </h2>
              <p className="mt-4 max-w-sm text-sm font-semibold leading-6 text-ink-soft/70">
                {isLogin
                  ? 'Satu tempat untuk workout, nutrisi, dan progress. Tidak perlu sempurna, cukup konsisten.'
                  : 'Buat akun, lengkapi profil, lalu biarkan GymTrack merangkum arah perjalananmu.'}
              </p>
            </div>

            <div className="relative mt-auto pt-10">
              <div className="rounded-[28px] bg-white/45 p-5 backdrop-blur-sm">
                {isLogin ? (
                  <>
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-sky-600/80">
                        Ringkasan minggu ini
                      </p>
                      <ProgressRing
                        value={91}
                        size={54}
                        stroke={6}
                        trackColor="rgba(255,255,255,0.45)"
                        color="rgba(25,26,23,0.82)"
                      >
                        <span className="text-[10px] font-extrabold">91%</span>
                      </ProgressRing>
                    </div>
                    <div className="mt-3 space-y-2.5">
                      <SummaryRow icon="dumbbell" label="Workout" value="3 sesi" />
                      <SummaryRow icon="leaf" label="Target kalori" value="2.100 kcal" />
                      <SummaryRow icon="trend" label="Progress" value="+5.6%" />
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-mint-600/80">
                      Yang akan kamu dapatkan
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {[
                        'Workout & volume latihan',
                        'Hitung nutrisi otomatis',
                        'Grafik progress tubuh',
                        'Foto & ukuran tubuh',
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm font-bold text-ink-soft"
                        >
                          <span className="grid h-6 w-6 place-items-center rounded-full bg-white/70 text-mint-600">
                            <Icon name="check" size={12} strokeWidth={2.5} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </aside>

          <section className="p-6 sm:p-10 lg:p-12">
            <Link href="/" className="inline-flex lg:hidden" aria-label="GymTrack home">
              <Logo />
            </Link>
            <div className="mt-8 lg:mt-0">{children}</div>
          </section>
        </div>
      </div>
    </main>
  );
}

function SummaryRow({
  icon,
  label,
  value,
}: {
  icon: 'dumbbell' | 'leaf' | 'trend';
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-2xl bg-white/55 px-3 py-2">
      <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-sky-600">
        <Icon name={icon} size={13} />
      </span>
      <span className="text-xs font-bold text-ink-soft">{label}</span>
      <span className="ml-auto text-xs font-extrabold text-ink">{value}</span>
    </div>
  );
}
