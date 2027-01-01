# SensorNodes untuk web

Jalankan backend sesuai [panduan utama](../README.md). Di folder ini jalankan `npm ci` dan `npm run dev` untuk pengembangan. Build produksi dan akses offline dijelaskan di [Modul 4](MODUL-4.md).

[LoginForm](src/LoginForm.jsx) membuka dashboard setelah autentikasi berhasil. [Klien Axios](src/services/api.js) memakai JWT untuk membaca sensor dan mengubah lampu. [App](src/App.jsx) memuat ulang data saat koneksi pulih. Saklar dinonaktifkan selama pengiriman dan ketika API tidak terhubung.

[Konfigurasi Tailwind](tailwind.config.js) menetapkan biru #3b82f6, kuning #f59e0b, merah #ef4444 dan latar #f8fafc. [StatusCard](src/components/StatusCard.jsx) memakai garis kiri 8 piksel sesuai status. [LightControlCard](src/components/LightControlCard.jsx) menampilkan saklar dan kecerahan. Grid berubah dari satu kolom ke dua pada 768 piksel dan tiga pada 1024 piksel.

Lihat [bukti tampilan](../output/Modul_3) dan [bukti sinkronisasi Android](../output/Modul_6). Jalankan `npm run lint` dan `npm run test:pwa` untuk memeriksa perubahan.
