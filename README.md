# GymTrack

![CI](https://github.com/khalish16/Project-POPL-klp16/actions/workflows/ci.yml/badge.svg)

Aplikasi web tracking kebugaran berbasis **Next.js 15 App Router**, **TypeScript**, **Tailwind CSS**, **Prisma ORM**, **Supabase PostgreSQL**, **Supabase Storage**, dan deploy di **Vercel**.

GymTrack membantu pengguna mencatat sesi latihan, set dan repetisi, profil nutrisi, riwayat berat badan, ukuran tubuh, serta foto progres. Seluruh data pengguna terisolasi per akun dan dilindungi session cookie.

## Live Demo

- Aplikasi: https://project-popl-klp16.vercel.app
- Health check: https://project-popl-klp16.vercel.app/api/health

## Fitur Utama

- Registrasi, login, logout, dan proteksi halaman dengan `middleware.ts`.
- Manajemen workout: mulai, tambah exercise, tambah set, selesai, batalkan, dan hapus.
- Kalkulasi nutrisi (BMR/TDEE, target kalori, makronutrien) melalui `NutritionFacade`.
- Pencatatan progress berat badan/body fat dan body measurement.
- Profil pengguna.
- Upload foto progres ke Supabase Storage (maksimal 5 MB, hanya gambar).
- Logging terstruktur dengan pola Singleton (`AppLogger`) ke console dan tabel `ActivityLog`.

## Teknologi

| Lapisan | Teknologi |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Bahasa | TypeScript |
| Styling | Tailwind CSS |
| ORM | Prisma 6 |
| Database | Supabase PostgreSQL |
| Penyimpanan foto | Supabase Storage (bucket publik) |
| CI/CD | GitHub Actions + Vercel |
| Container | Docker |

## Menjalankan Secara Lokal

### 1. Prasyarat

- Node.js 22 (disarankan, sesuai pipeline CI) dan npm.
- Akun/proyek Supabase (PostgreSQL + Storage).
- Git.

### 2. Clone dan instal dependency

```bash
git clone https://github.com/khalish16/Project-POPL-klp16.git
cd Project-POPL-klp16
npm install
```

`postinstall` akan otomatis menjalankan `prisma generate`.

### 3. Konfigurasi environment

Salin `.env.example` menjadi `.env`, lalu isi seluruh nilai.

```bash
cp .env.example .env
```

| Variabel | Keterangan |
| --- | --- |
| `DATABASE_URL` | Koneksi **Transaction Pooler** Supabase (port `6543`, tambahkan `?pgbouncer=true`). Dipakai runtime aplikasi. |
| `DIRECT_URL` | Koneksi **Direct/Session** Supabase (port `5432`). Dipakai Prisma untuk migrasi. |
| `SESSION_SECRET` | String acak panjang untuk menandatangani cookie session. |
| `SUPABASE_URL` | URL proyek Supabase, misalnya `https://<project-ref>.supabase.co`. |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role/secret key Supabase. **Hanya untuk server**, jangan diekspos ke client. |
| `SUPABASE_STORAGE_BUCKET` | Nama bucket foto, default `progress-photos`. |

Nilai asli tidak boleh di-commit. `.env` dan `.env.local` sudah diabaikan Git.

### 4. Siapkan database

Terapkan migrasi Prisma ke Supabase:

```bash
npx prisma generate
npx prisma migrate deploy
```

Saat mengembangkan skema baru di lokal, gunakan:

```bash
npx prisma migrate dev --name <nama-migrasi>
```

### 5. Siapkan Supabase Storage

1. Buka **Storage** pada dashboard Supabase.
2. Buat bucket bernama `progress-photos` (atau sesuaikan `SUPABASE_STORAGE_BUCKET`).
3. Aktifkan akses **public read** agar URL foto dapat ditampilkan, sementara upload/delete dilakukan server melalui service role key.

### 6. Jalankan aplikasi

```bash
npm run dev
```

Buka `http://localhost:3000`.

## Perintah Penting

```bash
npm run dev             # development server
npm run lint            # ESLint (next/core-web-vitals + next/typescript)
npx tsc --noEmit        # type checking
npm run build           # prisma generate + next build
npm start               # menjalankan hasil build produksi
npx prisma validate     # validasi schema Prisma
```

## Struktur OOP

Business logic dipisahkan dalam class:

- `NutritionCalculator`, `WorkoutCalculator` — perhitungan domain.
- `UserService`, `NutritionService`, `WorkoutService`, `ProgressService` — akses data dan aturan bisnis.
- `NutritionFacade` — menyederhanakan alur kalkulasi nutrisi.
- `AppLogger` — Singleton logger untuk logging aplikasi.

## Logging (Singleton `AppLogger`)

`lib/logger.ts` menyediakan `AppLogger.getInstance()` dengan method `info()`, `warn()`, dan `error()`.

- Setiap log ditulis sebagai **JSON terstruktur** ke console sehingga otomatis tertangkap **Vercel Runtime Logs**.
- Log penting juga disimpan ke tabel `ActivityLog` melalui Prisma secara **non-blocking** dan dibungkus `try/catch`, sehingga kegagalan logging tidak pernah menggagalkan response API.
- Metadata disanitasi: password, secret, token, cookie, authorization, session, dan API key diganti `[REDACTED]`.
- `middleware.ts` hanya menulis log ringan via `console.info` (`action: 'middleware.request'`) karena berjalan di Edge Runtime dan tidak mengimpor Prisma.
- Integrasi mencakup API auth, workouts, exercises, sets, nutrition, progress, measurements, profile, dan photos.

Contoh log:

```json
{"timestamp":"2026-11-29T10:00:00.000Z","level":"INFO","service":"gymtrack","action":"workouts.create","method":"POST","path":"/api/workouts","userId":1,"statusCode":200,"durationMs":42,"message":"Workout dimulai","metadata":{"workoutId":7}}
```

## CI/CD

### GitHub Actions

Workflow `.github/workflows/ci.yml` berjalan pada setiap `push` dan `pull_request` ke branch `main`:

1. Checkout repository.
2. Setup Node.js 22 dengan cache npm.
3. `npm ci`.
4. `npx prisma validate`.
5. `npx prisma generate`.
6. `npm run lint`.
7. `npx tsc --noEmit`.
8. `npm run build`.

Pipeline menggunakan environment dummy (bukan kredensial asli) agar validasi schema dan build dapat berjalan tanpa koneksi database nyata.

### Vercel

- Setiap push ke `main` memicu deployment produksi di Vercel.
- Environment variables (`DATABASE_URL`, `DIRECT_URL`, `SESSION_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET`) diatur di **Project Settings → Environment Variables**.
- Log runtime dapat dilihat di **Vercel → Project → Logs**.

## API

| Method | Endpoint | Keterangan |
| --- | --- | --- |
| `GET` | `/api/health` | Health check aplikasi dan koneksi database |
| `POST` | `/api/auth/register` | Registrasi pengguna |
| `POST` | `/api/auth/login` | Login |
| `POST` | `/api/auth/logout` | Logout |
| `GET`, `POST` | `/api/workouts` | Daftar/aktivasi workout |
| `PUT`, `DELETE` | `/api/workouts/[id]` | Ubah/hapus workout |
| `POST` | `/api/workouts/[id]/finish` | Selesaikan workout |
| `POST` | `/api/workouts/[id]/cancel` | Batalkan workout |
| `POST` | `/api/exercises` | Tambah exercise |
| `PUT`, `DELETE` | `/api/exercises/[id]` | Ubah/hapus exercise |
| `POST` | `/api/sets` | Tambah set |
| `PUT`, `DELETE` | `/api/sets/[id]` | Ubah/hapus set |
| `POST` | `/api/nutrition` | Simpan profil dan hitung nutrisi |
| `DELETE` | `/api/nutrition/[id]` | Hapus profil nutrisi |
| `GET`, `POST` | `/api/progress` | Daftar/tambah progress |
| `DELETE` | `/api/progress/[id]` | Hapus progress |
| `GET`, `POST` | `/api/measurements` | Daftar/tambah body measurement |
| `PUT`, `DELETE` | `/api/measurements/[id]` | Ubah/hapus measurement |
| `GET`, `PUT`, `DELETE` | `/api/profile` | Profil pengguna |
| `GET`, `POST` | `/api/photos` | Daftar/upload foto progres |
| `DELETE` | `/api/photos/[id]` | Hapus foto progres |

## Catatan

Foto progres sekarang disimpan pada **Supabase Storage** dan hanya URL publiknya yang dicatat di database. Folder `public/uploads` merupakan peninggalan versi UTS dan tidak lagi dipakai untuk upload baru.

## Docker

Aplikasi GymTrack telah dikontainerisasi menggunakan Docker.

### Docker Image

Docker Hub:
https://hub.docker.com/r/khalish16/project-popl-gymtrack

Image Tag:
`submit-UTS`

### Build Image

```bash
docker build -t project-popl-gymtrack:submit-UTS .
```

### Menjalankan Container

Saat ini aplikasi membutuhkan Supabase PostgreSQL dan Supabase Storage, sehingga environment variable harus diberikan saat container dijalankan.

```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  -e DIRECT_URL="postgresql://..." \
  -e SESSION_SECRET="..." \
  -e SUPABASE_URL="https://<project-ref>.supabase.co" \
  -e SUPABASE_SERVICE_ROLE_KEY="..." \
  -e SUPABASE_STORAGE_BUCKET="progress-photos" \
  project-popl-gymtrack:submit-UTS
```

Buka `http://localhost:3000`.

> Catatan: image `submit-UTS` di Docker Hub adalah artefak UTS yang masih menggunakan konfigurasi MySQL. Untuk versi UAS (Supabase), build ulang image dengan perintah di atas.
