# EHRT Garage — Company Profile & Brand Awareness Website

Website resmi **EHRT Garage** (*Ega Hermawan Racing Team*), bengkel spesialis BMW (E30, E36, E46 & seri BMW lainnya) dengan fokus **Convert, Restoration & Repaint** di Cibadak, Sukabumi.

## Tech Stack
- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS (*Warm Heritage Bimmer Garage* palette)
- **Icons:** Lucide React
- **Optional Backend:** Supabase (`src/lib/supabase.ts` & `supabase/schema.sql`)
- **Hosting:** Siap deploy di Vercel via GitHub

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Pengaturan Data Bengkel
Seluruh teks profil, daftar layanan, foto galeri, jam buka, link media sosial, dan nomor WhatsApp terpusat di:
- `src/data/garage.ts`

> **Catatan:** Periksa kembali nomor WhatsApp pada `GARAGE_INFO.whatsappNumber` dan `GARAGE_INFO.whatsappDisplay` di `src/data/garage.ts` sebelum deploy production.

## Deploy ke Vercel + GitHub
1. Push repository ini ke GitHub.
2. Import repository di Vercel (`Framework Preset: Next.js`).
3. (Opsional) Jika ingin menghubungkan Supabase untuk tabel `projects` dan `testimonials`, jalankan SQL di `supabase/schema.sql` lalu isi environment variables `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di Vercel.
