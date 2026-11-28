import Link from 'next/link';
import Icon, { type IconName } from '@/components/Icon';
import Logo from '@/components/Logo';
import ProgressRing from '@/components/ProgressRing';

const features: {
  icon: IconName;
  title: string;
  text: string;
  tone: string;
  iconTone: string;
}[] = [
  {
    icon: 'dumbbell',
    title: 'Workout terarah',
    text: 'Susun exercise, catat set, dan lihat volume latihanmu tanpa ribet.',
    tone: 'bg-sky-200',
    iconTone: 'text-sky-600',
  },
  {
    icon: 'leaf',
    title: 'Nutrisi terukur',
    text: 'BMI, BMR, TDEE, kalori, dan makro dihitung otomatis untukmu.',
    tone: 'bg-mint-200',
    iconTone: 'text-mint-600',
  },
  {
    icon: 'trend',
    title: 'Progress kelihatan',
    text: 'Pantau berat, body fat, ukuran tubuh, dan foto dalam satu tempat.',
    tone: 'bg-butter-200',
    iconTone: 'text-butter-600',
  },
  {
    icon: 'heart',
    title: 'Kebiasaan bertahan',
    text: 'Tampilan yang tenang membantumu fokus pada langkah kecil setiap hari.',
    tone: 'bg-peach-100',
    iconTone: 'text-peach-600',
  },
];

const steps = [
  {
    number: '01',
    title: 'Buat akun',
    text: 'Mulai dalam kurang dari satu menit. Datamu tersimpan dengan aman.',
  },
  {
    number: '02',
    title: 'Catat harian',
    text: 'Workout, nutrisi, dan progress cukup dicatat beberapa kali klik.',
  },
  {
    number: '03',
    title: 'Lihat perubahan',
    text: 'Grafik dan ringkasan membantu melihat arah perkembanganmu.',
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-cream">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-blob absolute -left-24 top-16 h-80 w-80 rounded-full bg-sky-200/60" />
        <div className="bg-blob absolute right-[-8rem] top-40 h-96 w-96 rounded-full bg-mint-200/55" />
        <div className="bg-blob absolute bottom-24 left-1/3 h-72 w-72 rounded-full bg-butter-200/45" />
      </div>

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <Link href="/" aria-label="GymTrack home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-bold text-ink-soft sm:flex">
          <a href="#fitur" className="transition hover:text-ink">
            Fitur
          </a>
          <a href="#cara-kerja" className="transition hover:text-ink">
            Cara kerja
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/login" className="btn-ghost hidden sm:inline-flex">
            Masuk
          </Link>
          <Link href="/register" className="btn-primary">
            Daftar
            <Icon name="arrow-up-right" size={16} />
          </Link>
        </div>
      </header>

      <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6 lg:pt-14">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-ink-soft shadow-card">
            <Icon name="sparkles" size={15} className="text-butter-500" />
            Pelacak kebugaran pribadi
          </span>

          <h1 className="mt-6 text-balance text-5xl font-extrabold leading-[1.02] tracking-[-0.055em] text-ink sm:text-6xl xl:text-[4.35rem]">
            Bikin hidup sehat{' '}
            <span className="inline-block rounded-[18px] bg-butter-200 px-2.5 pb-1">
              terasa ringan.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base font-medium leading-7 text-ink-soft/80 sm:text-lg sm:leading-8">
            GymTrack merangkum workout, kebutuhan nutrisi, dan perkembangan
            tubuhmu dalam satu ruang yang tenang. Fokus pada proses, bukan
            kesempurnaan.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/register" className="btn-primary px-6">
              Mulai sekarang
              <Icon name="arrow-right" size={17} />
            </Link>
            <Link href="/login" className="btn-secondary px-6">
              <Icon name="play" size={15} />
              Sudah punya akun?
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-ink-muted">
            {['Workout', 'Nutrisi', 'Progress'].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-mint-200 text-mint-600">
                  <Icon name="check" size={10} strokeWidth={2.5} />
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="animate-rise relative mx-auto w-full max-w-[470px] pb-8 [animation-delay:120ms]">
          <div
            aria-hidden
            className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-butter-200/80 blur-2xl"
          />

          <div className="relative rounded-[36px] bg-sky-200 p-6 shadow-lift sm:p-7">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/50 px-3.5 py-2 text-[11px] font-extrabold text-sky-600">
                <Icon name="target" size={14} />
                Your progress
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/60 text-ink">
                <Icon name="bell" size={17} />
              </span>
            </div>

            <div className="mt-7 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-sky-600/80">
                  Minggu ini
                </p>
                <p className="num mt-1 text-6xl font-extrabold tracking-[-0.07em] text-ink">
                  91<span className="text-3xl">%</span>
                </p>
                <p className="mt-1 text-sm font-bold text-ink/65">
                  dari target harian
                </p>
              </div>

              <ProgressRing value={91} size={148} stroke={11}>
                <span className="num text-2xl font-extrabold text-ink">1350</span>
                <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/55">
                  kalori
                </span>
              </ProgressRing>
            </div>

            <div className="mt-7 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/50 px-3 py-1.5 text-[11px] font-extrabold text-ink-soft">
                <Icon name="calendar" size={13} />
                19 September
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[11px] font-extrabold text-white">
                <Icon name="trend" size={13} />
                +5.6%
              </span>
            </div>
          </div>

          <div className="absolute -left-5 bottom-32 hidden w-44 -rotate-6 rounded-[24px] bg-white p-4 shadow-soft sm:block">
            <div className="flex items-center justify-between">
              <p className="eyebrow">Berat</p>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-cream-50 text-ink-muted">
                <Icon name="scale" size={13} />
              </span>
            </div>
            <p className="num mt-2 text-2xl font-extrabold text-ink">
              78.5 <span className="text-xs text-ink-muted">kg</span>
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-mint-600">
              <Icon name="check" size={10} /> turun 3 kg
            </p>
          </div>

          <div className="absolute -right-4 top-32 hidden w-40 rotate-6 rounded-[24px] bg-mint-200 p-4 shadow-soft sm:block">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-mint-600">
                Nutrisi
              </p>
              <Icon name="leaf" size={15} className="text-mint-600" />
            </div>
            <p className="num mt-2 text-2xl font-extrabold text-ink">2.100</p>
            <p className="text-[10px] font-bold text-ink/60">kcal target</p>
            <div className="mt-3 flex gap-1.5">
              <span className="h-1.5 flex-1 rounded-full bg-white/70" />
              <span className="h-1.5 w-6 rounded-full bg-mint-500" />
            </div>
          </div>

          <Link
            href="/register"
            className="absolute -bottom-1 left-6 right-6 flex items-center justify-between rounded-full bg-butter-200 px-5 py-3.5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <span className="text-sm font-extrabold text-ink">Mulai workout</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/55 text-ink">
              <Icon name="arrow-right" size={16} />
            </span>
          </Link>
        </div>
      </section>

      <section id="fitur" className="relative z-10 mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Fitur</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-ink sm:text-4xl">
              Semua yang kamu butuhkan.
            </h2>
          </div>
          <p className="max-w-sm text-sm font-medium leading-6 text-ink-muted">
            Tidak perlu banyak aplikasi. Catat, lihat, dan rayakan progres kecil
            dalam satu tempat.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      <section id="cara-kerja" className="relative z-10 mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-[36px] bg-white p-7 shadow-card sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="eyebrow">Cara kerja</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-ink">
                Tiga langkah kecil, satu kebiasaan besar.
              </h2>
              <p className="mt-3 max-w-md text-sm font-medium leading-6 text-ink-muted">
                GymTrack dibuat untuk dipakai setiap hari, bukan hanya saat
                semangat sedang tinggi.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {steps.map((step) => (
                <div key={step.number} className="rounded-[24px] bg-cream-50 p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-butter-200 text-xs font-extrabold text-ink">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-sm font-extrabold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium leading-5 text-ink-muted">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-10">
        <div className="relative overflow-hidden rounded-[36px] bg-ink px-7 py-10 text-white sm:px-12 sm:py-14">
          <div
            aria-hidden
            className="bg-blob absolute -right-16 -top-20 h-64 w-64 rounded-full bg-mint-200/25"
          />
          <div
            aria-hidden
            className="bg-blob absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-butter-200/20"
          />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow text-butter-200">Mulai hari ini</p>
              <h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
                Progres pertamamu dimulai dari satu catatan.
              </h2>
              <p className="mt-3 max-w-xl text-sm font-medium leading-6 text-white/60">
                Buat akun gratis, lengkapi profil, dan biarkan GymTrack merangkum
                arah perjalananmu.
              </p>
            </div>

            <Link
              href="/register"
              className="btn shrink-0 bg-butter-200 px-6 text-ink hover:bg-butter-300 hover:shadow-lift"
            >
              Buat akun gratis
              <Icon name="arrow-up-right" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-line/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Logo />
            <p className="mt-2 max-w-xs text-xs font-medium leading-5 text-ink-muted">
              Pelacak workout, nutrisi, dan progress yang terasa personal.
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs font-bold text-ink-muted">
            <Link href="/login" className="transition hover:text-ink">
              Masuk
            </Link>
            <Link href="/register" className="transition hover:text-ink">
              Daftar
            </Link>
            <span>© {new Date().getFullYear()} GymTrack</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  text,
  tone,
  iconTone,
}: {
  icon: IconName;
  title: string;
  text: string;
  tone: string;
  iconTone: string;
}) {
  return (
    <article className="card group p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <span
        className={`grid h-12 w-12 place-items-center rounded-2xl ${tone} ${iconTone}`}
      >
        <Icon name={icon} size={21} />
      </span>
      <h3 className="mt-5 text-base font-extrabold text-ink">{title}</h3>
      <p className="mt-2 text-sm font-medium leading-6 text-ink-muted">{text}</p>
    </article>
  );
}
