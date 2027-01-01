# Pengujian PWA SensorNodes

Jalankan API lalu buka build produksi React di http://localhost:4173 dengan `npm run build` dan `npm run preview`. Masuk saat online. Tunggu dashboard terhubung dan service worker aktif. Matikan jaringan browser lalu muat ulang. Banner merah muncul dan data terakhir tetap terbaca selama sesi masih berlaku. Saklar nonaktif sampai API kembali terhubung.

Gunakan `npm run test:pwa` sesudah menghentikan preview manual untuk memeriksa manifest, ikon, cache, koneksi ulang, dan kontrol lampu pada dua ukuran layar. Tes menulis bukti ke [Modul_4](../output/Modul_4). Berkas offline-cache.png menggunakan data API lokal. Berkas offline-desktop.png dan offline-mobile.png memakai data contoh ketika API tidak tersedia sejak awal.

Audit kategori PWA memakai Lighthouse 11.7.1 sesuai versi laporan. Untuk mengulang, jalankan preview lalu gunakan perintah berikut dari folder ui-system.

```powershell
npx.cmd --yes lighthouse@11.7.1 http://localhost:4173 --only-categories=pwa --chrome-flags="--headless=new" --output=html --output=json --output-path=../output/Modul_4/lighthouse-pwa
```
