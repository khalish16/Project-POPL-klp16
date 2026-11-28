# GymTrack — Design System

> Referensi visual: **“Health Tracker / Calorie Counter”** oleh **Ronald Olsen for Awsmd** di Dribbble
> (https://dribbble.com/shots/23086567-Health-Tracker).
> Desain referensi adalah mobile app dengan suasana lembut, pastel, membulat, dan sangat lega.
> Dokumen ini menerjemahkan bahasa visual tersebut ke aplikasi web GymTrack yang responsive.

---

## 1. Konsep

GymTrack terasa seperti **companion kesehatan pribadi**, bukan dashboard administrasi.
Semua permukaan dibuat lembut: latar cream hangat, kartu putih membulat, aksen pastel
sky blue, mint green, butter yellow, dan peach. Angka penting dibuat besar dan tegas,
sementara label dibuat kecil, tenang, dan berwarna abu hangat.

**Kata kunci:** calm, friendly, airy, soft-rounded, optimistic, personal.

**Prinsip:**

1. **Satu fokus per kartu.** Setiap kartu punya satu angka atau satu aksi utama.
2. **Warna pastel = konteks, bukan dekorasi.** Sky untuk progress, mint untuk nutrisi,
   butter untuk aksi/energi, peach untuk peringatan atau body fat.
3. **Banyak ruang kosong.** Jarak antarkartu 16–24 px, padding kartu 24–32 px.
4. **Bentuk membulat konsisten.** Tidak ada sudut tajam; kartu besar memakai radius 28–36 px.
5. **Angka adalah bintang.** Gunakan font weight 800, tracking rapat, dan `tabular-nums`.

---

## 2. Design Tokens

### 2.1 Warna

| Token | Hex | Pemakaian |
|---|---|---|
| `cream` | `#F4F2ED` | Latar halaman utama |
| `cream-50` | `#FAF9F6` | Latar input, area sekunder |
| `cream-200` | `#E9E5DC` | Border, pemisah |
| `line` | `#E8E4DA` | Border kartu/input |
| `white` | `#FFFFFF` | Permukaan kartu |
| `ink` | `#191A17` | Teks utama, tombol primer |
| `ink-soft` | `#41423C` | Teks sekunder |
| `ink-muted` | `#8B8B83` | Label, caption, placeholder |
| `sky-50` | `#F1FAFD` | Latar kartu sky paling terang |
| `sky-100` | `#DFF4FA` | Hover/soft fill |
| `sky-200` | `#BFE8F3` | Kartu progress utama |
| `sky-500` | `#5FB6CB` | Aksen/ikon sky |
| `sky-600` | `#2E8FA6` | Teks di atas sky terang |
| `mint-50` | `#F5FAEE` | Latar kartu nutrisi terang |
| `mint-100` | `#EAF6DB` | Nav aktif, chip sukses |
| `mint-200` | `#D3EBB9` | Kartu nutrisi |
| `mint-500` | `#7CAE4D` | Aksen mint |
| `mint-600` | `#5C8437` | Teks di atas mint |
| `butter-50` | `#FFFCEB` | Latar tip/CTA lembut |
| `butter-100` | `#FFF7C2` | Chip, highlight |
| `butter-200` | `#FFEE8C` | Tombol aksi utama/aksen |
| `butter-500` | `#E8C93A` | Aksen kuning lebih tua |
| `butter-600` | `#A88F19` | Teks peringatan lembut |
| `peach-50` | `#FFF4EE` | Latar error lembut |
| `peach-100` | `#FFE6D8` | Kartu body fat |
| `peach-200` | `#FFC9A9` | Aksen peringatan |
| `peach-500` | `#F0824B` | Ikon/aksen peach |
| `peach-600` | `#C55C2A` | Teks error |
| `lilac-100` | `#EFEAFB` | Aksen sekunder langka |
| `lilac-200` | `#DCD2F4` | Grafik/foto placeholder |

**Proporsi warna:** 60% cream/putih, 25% netral ink, 15% pastel. Jangan memakai
pastel sebagai latar teks panjang; pastel hanya untuk blok kecil dan kartu fokus.

### 2.2 Tipografi

- **Font:** Manrope (variable, weight 400–800), dimuat lokal via `next/font/local`.
- **Display / hero:** 48–64 px, weight 800, tracking `-0.04em`, line-height 1.05.
- **Page title:** 32–40 px, weight 800, tracking `-0.03em`.
- **Section title:** 20–24 px, weight 700.
- **Body:** 15–16 px, weight 500, line-height 1.6.
- **Label:** 11–12 px, weight 700, uppercase, tracking `0.08em`, warna `ink-muted`.
- **Angka statistik:** 32–48 px, weight 800, `font-variant-numeric: tabular-nums`.
- **Caption:** 12–13 px, weight 500, `ink-muted`.

### 2.3 Spacing & Grid

- Basis 4 px. Skala umum: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64.
- Container maksimum: **1200 px**, padding horizontal 20 px (mobile) / 32 px (desktop).
- Jarak antarkartu: 16–20 px. Jarak antarseksi: 32–48 px.
- Sidebar desktop: lebar **272 px**, margin 16 px dari tepi; konten utama
  memakai padding-left **304 px**.
- Breakpoint: `sm 640`, `md 768`, `lg 1024`, `xl 1280`.

### 2.4 Radius

| Elemen | Radius |
|---|---|
| Kartu standar | 28 px (`rounded-[28px]`) |
| Kartu hero / auth panel | 36 px (`rounded-[36px]`) |
| Input, select, textarea | 16 px (`rounded-2xl`) |
| Tombol | full / pill |
| Icon button | full |
| Foto progress | 20–24 px |
| Chip / badge | full |

### 2.5 Shadow

| Token | Nilai | Pemakaian |
|---|---|---|
| `shadow-card` | `0 2px 10px rgba(25,26,23,.03)` | Kartu diam |
| `shadow-soft` | `0 18px 50px -24px rgba(25,26,23,.18)` | Kartu utama, sidebar |
| `shadow-lift` | `0 30px 80px -40px rgba(25,26,23,.25)` | Elemen mengambang / hover |

Tidak memakai shadow hitam pekat. Bayangan harus terasa seperti kabut hangat.

---

## 3. Komponen

### 3.1 Tombol

| Varian | Tampilan | Pemakaian |
|---|---|---|
| `btn-primary` | Latar ink, teks putih, pill | Aksi utama di halaman |
| `btn-accent` | Latar butter-200, teks ink, pill | Aksi “mulai/simpan” yang ramah |
| `btn-secondary` | Latar putih, border line, teks ink | Aksi sekunder |
| `btn-ghost` | Transparan, hover cream-50 | Aksi tersier / nav |
| `icon-btn` | Lingkaran putih 44 px, shadow-card | Search, bell, plus, close |

Semua tombol minimal 44 px tinggi, memiliki `focus-visible` ring 2 px sky-500,
dan transisi 150–200 ms.

### 3.2 Input & Form

- Latar `cream-50`, border `line`, radius 16 px, tinggi 48–52 px.
- Focus: border `ink`, ring 2 px `sky-100`.
- Label kecil di atas input, weight 600, warna `ink-soft`.
- Error: border `peach-400`, teks `peach-600`, latar `peach-50`.
- Select memakai chevron kustom dan tampilan yang sama dengan input.
- Segmented control (gender) memakai dua pill; yang aktif berlatarbelakang ink.

### 3.3 Kartu

- **Kartu putih:** `bg-white rounded-[28px] p-6 shadow-card border border-white`.
- **Kartu sky:** `bg-sky-200`, teks ink; untuk progress utama.
- **Kartu mint:** `bg-mint-200`, teks ink; untuk nutrisi.
- **Kartu butter:** `bg-butter-200`, teks ink; untuk aksi/energi.
- **Kartu peach:** `bg-peach-100`, teks ink; untuk body fat/error.
- Header kartu: judul 16–20 px bold + caption abu; aksi di kanan berupa link
  teks atau icon button.
- Sudut dalam kartu berwarna boleh memakai permukaan putih transparan
  (`bg-white/40`) untuk stat-shot, seperti di referensi.

### 3.4 Chip & Status

- Chip netral: `bg-cream-50 text-ink-muted`, pill, 12 px.
- `AKTIF`: `bg-butter-100 text-butter-600`.
- `SELESAI`: `bg-mint-100 text-mint-600`.
- `DIBATALKAN`: `bg-peach-100 text-peach-600`.
- Chip hero di atas kartu berwarna: `bg-white/40 text-ink`.

### 3.5 Navigasi

**Desktop:** sidebar mengambang, putih, radius 32 px, margin 16 px dari tepi,
tinggi `calc(100vh - 32px)`. Logo di atas; menu di tengah; tip card + logout di bawah.
Item aktif memakai `bg-mint-100 text-ink` dan ikon di lingkaran putih.

**Mobile:** top bar tipis berisi logo dan tombol menu. Drawer muncul dari kiri
dengan backdrop `ink/20` + blur. Item menu berukuran 48 px agar mudah disentuh.

### 3.6 Progress Ring

- SVG lingkaran, stroke 10–12 px, `stroke-linecap="round"`.
- Track putih transparan 30–35% di atas kartu berwarna.
- Isi putih 90% atau ink sesuai kontras.
- Di tengah: angka besar + label kecil.
- Nilai di-clamp 0–100%; selalu disertai teks persentase agar tidak
  bergantung pada warna/visual saja.

### 3.7 Chart

- Line chart tanpa grid vertikal; grid horizontal sangat tipis (`cream-200`).
- Garis 2.5 px, tension 0.4, titik hanya muncul saat hover.
- Area di bawah garis memakai gradient mint/sky transparan.
- Tooltip: latar ink, teks putih, radius 12 px, tanpa legend.
- Tinggi chart 240–280 px; sumbu memakai 11 px `ink-muted`.

### 3.8 Foto Progress

- Grid 2 kolom (mobile) / 4 kolom (desktop), rasio 1:1, `object-cover`, radius 20 px.
- Overlay tombol hapus muncul saat hover/focus.
- Tombol upload berupa label pill dengan ikon kamera.
- Empty state: kotak putus-putus cream dengan ikon kamera dan teks singkat.

---

## 4. Layout Halaman

### 4.1 Landing (`/`)

- Latar cream dengan blob pastel blur (sky, mint, butter) di belakang hero.
- Navbar: logo kiri; “Masuk” (ghost) dan “Daftar” (primary) kanan.
- Hero dua kolom: headline besar + CTA di kiri; komposisi kartu mock di kanan
  (kartu sky “Your Progress” dengan ring, kartu mint nutrisi, pill butter).
- Di mobile komposisi kartu tetap tampil di bawah teks, skala diperkecil.
- Section fitur: 4 kartu pastel dengan ikon dan deskripsi singkat.
- CTA band: kartu besar mint/butter dengan ajakan membuat akun.
- Footer minimal.

### 4.2 Auth (`/login`, `/register`)

- Kartu besar dua kolom (panel pastel kiri + form kanan), radius 36 px.
- Panel kiri berisi logo, headline, dan 2–3 mini card dekoratif.
- Form: judul, subjudul, field, error box peach, tombol utama full width,
  link ke halaman auth lain.
- Mobile: panel kiri disembunyikan; logo tampil di atas form.

### 4.3 Dashboard (`/dashboard`)

- Sapaan “Halo, {username}” + tanggal hari ini.
- Baris hero:
  - Kartu sky besar (7/12): persentase progres menuju target berat,
    ring berat terakhir, tanggal update.
  - Kolom kanan (5/12): dua kartu stat mini (berat saat ini, target kalori)
    dan kartu butter workout aktif.
- Baris kedua: grafik tren berat (8/12) + kartu mint nutrisi harian (4/12)
  berisi kalori, protein, karbo, lemak, air.
- Semua kartu memiliki link aksi ke halaman terkait.

### 4.4 Workout (`/workout`)

- Tanpa sesi aktif: kartu putih besar “Siap mulai sesi baru?” dengan input nama,
  quick-pick nama workout, dan tombol butter; kartu tip di samping.
- Sesi aktif: kartu sky dengan nama sesi, timer besar, tombol Selesai (ink)
  dan Batalkan (secondary).
- Exercise list: kartu putih per exercise; header berisi nomor urut di lingkaran
  mint, nama, jumlah set, dan volume; form set di area cream inset.
- Riwayat: daftar kartu dengan status chip dan tanggal.

### 4.5 Nutrition (`/nutrition`)

- Dua kolom: form (kiri) dan hasil (kanan).
- Form dikelompokkan menjadi “Tentang kamu”, “Aktivitas”, dan “Goal”.
- Hasil: kartu sky dengan BMI besar + kategori, lalu grid kartu kecil
  (BMR, TDEE, target kalori, protein, karbo, lemak, air).
- Tambahkan bar BMI dengan marker dan progress bar makro pastel.
- Jika profil sudah ada, hasil langsung ditampilkan tanpa perlu submit ulang.

### 4.6 Progress (`/progress`)

- Baris atas: grafik berat (8/12) + form tambah progress di kartu mint (4/12).
- Baris tengah: target status di kartu butter (5/12) + body measurements (7/12).
- Foto progress full width di bawah, grid 2/4 kolom.
- Semua riwayat measurement ditampilkan sebagai baris chip ringkas.

---

## 5. Responsive & Interaksi

- Mobile-first. Konten utama tetap satu kolom hingga `lg`.
- Sidebar berubah menjadi drawer di bawah `md`.
- Timer workout tetap terlihat jelas; tombol aksi menjadi full width di mobile.
- Hover: kartu naik `-translate-y-0.5` + `shadow-lift` (hanya perangkat pointer).
- Transisi: 150–250 ms `ease-out`; tidak ada animasi yang mengganggu timer.
- Hormati `prefers-reduced-motion` untuk animasi dekoratif.
- Gambar progress memakai `loading="lazy"` dan `alt` yang deskriptif.

---

## 6. Aksesibilitas

- Kontras teks minimal 4.5:1; angka besar di kartu pastel memakai `ink`.
- Jangan hanya mengandalkan warna untuk status; sertakan teks status.
- Semua input memiliki `<label>` yang terhubung.
- Tombol ikon memiliki `aria-label`.
- Focus visible ring 2 px `sky-500` + offset 2 px.
- Target sentuh minimal 44×44 px.
- Chart diberi ringkasan teks (mis. “12 data berat, terakhir 78.5 kg”).
- Progress ring disertai angka persentase di tengah.

---

## 7. Implementasi

### 7.1 File utama

| File | Peran |
|---|---|
| `tailwind.config.ts` | Token warna, font, radius, shadow |
| `app/globals.css` | Base style + komponen `.card`, `.btn-*`, `.input`, `.label`, `.chip` |
| `app/layout.tsx` | Memuat Manrope lokal sebagai `--font-manrope` |
| `components/Icon.tsx` | Set ikon SVG line (stroke 1.7) |
| `components/Logo.tsx` | Wordmark dan mark GymTrack |
| `components/ProgressRing.tsx` | Ring SVG reusable |
| `components/AppShell.tsx` | Header halaman + layout konten |
| `components/Sidebar.tsx` | Sidebar desktop + drawer mobile |
| `components/WeightChart.tsx` | Line chart Chart.js bergaya pastel |
| `components/NutritionForm.tsx` | Form + kartu hasil nutrisi |
| `components/WorkoutClient.tsx` | UI workout interaktif |
| `components/ProgressClient.tsx` | UI progress, measurement, foto |

### 7.2 Mapping Tailwind

```ts
colors: {
  cream: { DEFAULT: '#F4F2ED', 50: '#FAF9F6', 200: '#E9E5DC' },
  line: '#E8E4DA',
  ink: { DEFAULT: '#191A17', soft: '#41423C', muted: '#8B8B83' },
  sky: { 50:'#F1FAFD', 100:'#DFF4FA', 200:'#BFE8F3', 500:'#5FB6CB', 600:'#2E8FA6' },
  mint: { 50:'#F5FAEE', 100:'#EAF6DB', 200:'#D3EBB9', 500:'#7CAE4D', 600:'#5C8437' },
  butter: { 50:'#FFFCEB', 100:'#FFF7C2', 200:'#FFEE8C', 500:'#E8C93A', 600:'#A88F19' },
  peach: { 50:'#FFF4EE', 100:'#FFE6D8', 200:'#FFC9A9', 500:'#F0824B', 600:'#C55C2A' },
  lilac: { 100:'#EFEAFB', 200:'#DCD2F4', 600:'#7A64B8' },
}
```

### 7.3 Aturan pemakaian

**Lakukan**

- Gunakan `bg-cream` untuk halaman dan `bg-white` untuk kartu.
- Gunakan kartu berwarna hanya untuk 1–2 blok fokus per halaman.
- Pertahankan heading tebal dan angka besar.
- Beri jarak lega; lebih baik kurangi elemen daripada memadatkan.

**Hindari**

- Sudut tajam, border gelap tebal, atau shadow hitam pekat.
- Gradien warna-warni yang ramai.
- Teks abu terang di atas pastel.
- Tombol besar berwarna pastel semua; minimal satu aksi memakai ink.
- Emoji sebagai ikon utama (kecuali sapaan kecil).

---

## 8. Referensi

- Dribbble — Ronald Olsen for Awsmd, **Health Tracker**, shot 23086567.
- Palet dan proporsi diambil sebagai inspirasi, bukan reproduksi 1:1.
- Layout diadaptasi dari mobile app menjadi web responsive dengan sidebar desktop
  dan drawer mobile.
