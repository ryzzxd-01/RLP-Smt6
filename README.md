# SensorNodes · RLP Semester 6

Dashboard React dan Flutter memakai API NestJS yang sama. Keduanya membaca lima sensor simulasi serta bisa mengubah status satu lampu. Perubahan dari klien lain terlihat setelah memuat ulang data.

Adaptasi dari [Ki1i1/-RLPSmt6](https://github.com/Ki1i1/-RLPSmt6/tree/64b9f67). Versi ini memperbarui tampilan, aturan domain, kendali lampu, PWA, dan pengujian lintas perangkat.

[ZIP bukti dan cuplikan kode](output/PraktikumTerintegrasi_ryzzxd-01.zip) · [PDF bukti Modul 2–7](output/Laporan_Bukti_Modul2-7.pdf) · [Demo Flutter](output/Modul_5/Demo_Modul5_Flutter.mp4) · [Koleksi Postman](postman/integrasi.postman_collection.json)

![React dan emulator Android setelah lampu dimatikan](output/Modul_6/sinkron-mati.png)

## Menjalankan praktikum

Gunakan Node.js 24 dan Flutter dengan Dart 3.13.5 atau versi kompatibel. Jalankan setiap aplikasi di terminal terpisah dari akar repo. Akun lokal praktikum memakai username `admin` dan password `password123`.

| Aplikasi | Perintah |
| --- | --- |
| API | `npm ci` lalu `npm run start:dev` |
| React | `cd ui-system`, `npm ci`, `npm run build`, lalu `npm run preview` |
| Flutter dengan API | `cd iot_mobile_app`, `flutter pub get`, lalu `flutter run` |
| Simulasi Flutter tanpa API | Dari `iot_mobile_app`, jalankan `flutter run -t lib/main_simulation.dart` |

Buka React di http://localhost:4173. Untuk Flutter Web jalankan `flutter run -d edge`. Flutter memakai http://10.0.2.2:3000 di emulator Android dan http://localhost:3000 di web. Untuk mengganti alamat gunakan `VITE_API_BASE_URL` saat build React atau `--dart-define=API_BASE_URL=https://api.example.com` untuk Flutter.

Di Windows gunakan `npm.cmd` bila skrip PowerShell dibatasi. Bila pembuatan symlink plugin desktop Flutter diblokir, aktifkan Developer Mode untuk build Windows atau gunakan salinan proyek khusus Android/web tanpa folder desktop.

## Modul dan bukti

| Modul | Implementasi | Hasil |
| --- | --- | --- |
| 2 | [Sensor](src/sensor) dan [lampu](src/light-control) memisahkan domain, application, dan infrastructure. Batas suhu normal inklusif 15–35 °C. Baterai perangkat kritis di bawah 20%. | [Lima endpoint dan hasil Newman](output/Modul_2) |
| 3 | [StatusCard](ui-system/src/components/StatusCard.jsx) dan [LightControlCard](ui-system/src/components/LightControlCard.jsx) memakai token Tailwind 3. | [Desktop, tablet, ponsel](output/Modul_3) |
| 4 | [App.jsx](ui-system/src/App.jsx) memantau perubahan jaringan. Saat offline, sesi aktif dapat membaca cache dan kontrol lampu dinonaktifkan. | [Audit dan reload offline](output/Modul_4) |
| 5 | [Provider](iot_mobile_app/lib/providers/sensor_provider.dart) mengelola simulasi suhu, saklar dan kecerahan 0–100%. Dalam simulasi lokal, suhu di atas 30 °C memicu peringatan dan di atas 40 °C memicu kondisi kritis. | [Demo dan tiga kondisi](output/Modul_5) |
| 6 | [Axios](ui-system/src/services/api.js) dan [ApiService](iot_mobile_app/lib/services/api_service.dart) membaca data saat dibuka dan setelah refresh. | [Log dan sinkronisasi Android](output/Modul_6) |
| 7 | [JWT](src/auth), [login React](ui-system/src/LoginForm.jsx) dan [secure storage](iot_mobile_app/lib/services/auth_service.dart) mengelola akses. | [Login, DevTools, JWT](output/Modul_7) |

## Kontrak API

`POST /auth/login` menerima JSON `{"username":"admin","password":"password123"}` dan mengembalikan HTTP 201 serta `access_token`. Rute berikut memerlukan `Authorization: Bearer <token>`.

| Metode dan rute | Hasil |
| --- | --- |
| GET /sensor/web/analytics | Daftar detail, nilai, satuan, status, baterai dan waktu ISO. Alias tersedia di /sensor/web/dashboard. |
| GET /sensor/mobile/dashboard | Array ringkas dengan id, v, u, st dan batt |
| GET /light-control/web | isOn dan brightness |
| GET /light-control/mobile | isOn |
| POST /light-control/toggle | HTTP 200 dengan status terbaru. Saat mati nilai kecerahan 0%, saat menyala kembali 75%. |

Data berada di memori dan kembali ke kondisi awal ketika API dimulai ulang. Pengaturan kecerahan manual hanya tersedia di simulasi Modul 5. Contoh BFF memakai aturan numerik yang sama untuk kelima pembacaan, termasuk data simulasi non-suhu.

## Verifikasi

Jalankan `npm test -- --runInBand`, `npm run test:e2e -- --runInBand` dan `npm run lint` di akar repo. Di `ui-system`, hentikan preview manual lalu jalankan `npm run lint` dan `npm run test:pwa`. Pengujian Edge memakai port 4173. Di `iot_mobile_app`, jalankan `flutter analyze` dan `flutter test`.

Jalankan koleksi integrasi berurutan saat API aktif. Koleksi mengambil JWT, memeriksa kelima endpoint, mengubah lampu lalu mengembalikan keadaan semula. Untuk uji manual matikan lampu di web, tekan **Refresh dari API** di Android, lalu nyalakan di Android dan tekan **Muat ulang data** di web.

## Konfigurasi sesi

JWT berlaku satu jam. React menyimpan sesi di localStorage dan Flutter memakai flutter_secure_storage. Respons 401 mengakhiri sesi yang ditolak. Di luar praktikum gunakan HTTPS, atur `JWT_SECRET` acak minimal 32 byte dan `ADMIN_PASSWORD` privat, lalu isi `CORS_ORIGINS` dengan daftar origin yang dipisahkan koma. Jangan masukkan berkas .env atau token ke Git.
