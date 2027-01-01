# SensorNodes untuk Flutter

## Mode terhubung

Jalankan API dari akar repo dengan `npm run start:dev`. Di folder ini jalankan `flutter pub get` lalu `flutter run` pada emulator Android atau `flutter run -d edge` untuk web. Login dengan akun praktikum dari [panduan utama](../README.md). Flutter menyimpan token melalui flutter_secure_storage. Build Android memakai minSdk minimal 24.

[ApiService](lib/services/api_service.dart) memilih 10.0.2.2 untuk emulator Android dan localhost untuk web. Tombol **Refresh dari API** membaca data sensor dan lampu dari NestJS. Saklar mengirim POST ke /light-control/toggle. Aplikasi memakai status yang dikembalikan server. Ubah lampu pada React lalu tekan refresh di Flutter untuk menguji sinkronisasi.

## Simulasi Modul 5

Jalankan `flutter run -t lib/main_simulation.dart`. Mode ini tidak membutuhkan login atau server.

1. Tekan **Simulasi Overheat (S1)** untuk mengubah pembacaan pertama dari 24,5 °C menjadi 45 °C. Kartu berubah merah.
2. Tekan **Simulasi peringatan** untuk mencoba 35 °C. Kartu berubah kuning.
3. Nyalakan lampu dan geser kecerahan antara 0 dan 100%. Ikon lampu berubah dari abu-abu ke kuning.
4. Tekan **Reset simulasi** untuk memulihkan sensor, mematikan lampu, dan mengembalikan kecerahan ke 75%.

[SensorProvider](lib/providers/sensor_provider.dart) memisahkan simulasi dari mode API. Batas lokal untuk peringatan dan kondisi kritis masing-masing di atas 30 °C dan 40 °C. Mode API mengikuti aturan domain NestJS. [Demo Flutter](../output/Modul_5/Demo_Modul5_Flutter.mp4)

## Pengujian

Jalankan `flutter analyze` dan `flutter test`. Pengujian mencakup perubahan state, tampilan pada layar kecil, batas kecerahan, koneksi API, otorisasi Bearer, dan penghapusan sesi saat HTTP 401.
