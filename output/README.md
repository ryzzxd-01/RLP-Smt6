# Bukti praktikum SensorNodes

[Repositori RLP-Smt6](https://github.com/ryzzxd-01/RLP-Smt6) merupakan adaptasi dari [Ki1i1/-RLPSmt6](https://github.com/Ki1i1/-RLPSmt6/tree/64b9f67). Berkas dalam paket ini berasal dari pengujian versi adaptasi.

Buka [laporan 16 halaman](Laporan_Bukti_Modul2-7.pdf) untuk mengikuti urutan uji. Gambar dalam PDF terhubung ke bukti beresolusi penuh di GitHub. Gambar dan laporan per modul juga tersedia langsung di arsip.

| Folder | Isi utama |
| --- | --- |
| [Modul_2](Modul_2) | Struktur VS Code, aturan domain, lima respons API, laporan Postman CLI, hasil Newman dan pengujian NestJS |
| [Modul_3](Modul_3) | Token Tailwind, dua komponen, dan grid React di desktop, tablet, serta ponsel |
| [Modul_4](Modul_4) | Manifest, ikon, listener jaringan, cache, laporan Lighthouse 11.7.1 dan hasil Playwright |
| [Modul_5](Modul_5) | Tiga kondisi simulasi Flutter dan hasil 18 tes |
| [Modul_6](Modul_6) | Log HTTP dan tangkapan React serta emulator Android API 36, sebelum dan sesudah saklar ditekan |
| [Modul_7](Modul_7) | Guard, login, DevTools, payload JWT, dan perbandingan respons 401, 201, 200 |

## Isi arsip ZIP

Di dalam arsip, berkas Demo_Modul5_Flutter.mp4 berada di folder utama. Di GitHub, video berada di output/Modul_5. Video berdurasi 8,8 detik direkam dari Flutter Web dengan entry point lib/main_simulation.dart. Bukti Modul 6 berasal dari aplikasi Flutter di emulator Android.

Folder backend_snippets memuat kode dari src, web_snippets dari ui-system, dan mobile_snippets dari iot_mobile_app. Setiap folder mempertahankan susunan kode aslinya. Koleksi integrasi ada di postman/integrasi.postman_collection.json. Gunakan repo untuk menjalankan proyek lengkap.

## Membaca hasil uji

- Postman CLI dan Newman menjalankan koleksi yang sama pada sesi terpisah. Waktu pembacaan dan penerbitan token bisa berbeda. Buka postman.html di browser untuk rincian setiap permintaan atau postman.json untuk membaca respons tanpa koneksi. Token telah disamarkan.
- Uji web menggunakan Edge dan Playwright dengan ukuran layar yang ditetapkan. Berkas offline-cache.png memakai data dari API. Dua tangkapan offline lain menunjukkan contoh lokal ketika belum ada respons yang tersimpan.
- Pada Modul 6, berkas sinkron-*.png menyandingkan tangkapan layar kedua aplikasi dalam satu sesi uji. Tangkapan tiap aplikasi juga tersedia terpisah. Perubahan lintas perangkat terlihat setelah refresh.
- Pada Modul 7, kunci penandatanganan tidak dimasukkan ke JWT.io. Gunakan tampilan decoder untuk membaca klaim dan hasil API untuk memeriksa penerimaan token.
