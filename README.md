# DIN-VPN (versi Vercel)

Next.js 14 (App Router) + Neon Postgres. API Key VPN hanya dipakai di route handler server.

## Deploy
1. Upload folder ini ke repo GitHub, lalu Import di Vercel.
2. Vercel -> Storage -> tambahkan Neon Postgres (mengisi `DATABASE_URL` otomatis).
3. Tambahkan env `AUTH_SECRET` (`openssl rand -base64 32`), serta `VPN_AUTH_HEADER` dan `VPN_AUTH_PREFIX` sesuai API server Anda.
4. Jalankan isi `schema.sql` di SQL Editor Neon.
5. Deploy, daftar akun di website, lalu jadikan admin lewat SQL:
   `UPDATE users SET role='admin' WHERE email='emailanda@contoh.com';`
6. Login lagi, buka /admin, tambahkan server (domain, API URL, Auth Key, harga).

## Wajib disesuaikan
`lib/vpn.js` berisi pemetaan request ke API VPN (fungsi `toBody`, metode DELETE, header auth).
Samakan dengan OpenAPI/dokumentasi asli. Hasil response API disimpan apa adanya sebagai "konfigurasi" akun.

## Belum ada
Renew (tidak ada endpoint renew di daftar API), Telegram, pembayaran otomatis (saat ini top up diverifikasi manual oleh admin), pembatasan percobaan login.
