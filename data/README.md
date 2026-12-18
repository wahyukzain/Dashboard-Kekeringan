# Data uji waktu respons / Response-time test data

**Bahasa:** [Bahasa Indonesia](#bahasa-indonesia) · [English](#english)

## Bahasa Indonesia

Folder ini memuat hasil mentah uji waktu respons DroughtMap Edu yang dijalankan pada 17 Desember 2026 (WIB). Waktu ini adalah hasil uji awal pada kondisi yang dicatat di bawah. Hasilnya belum menunjukkan kinerja saat satu kelas memakai peta bersamaan.

### `uji_waktu_respons_bagianA_20261217.csv`: waktu respons server

Dibuat dengan [`gee/uji_waktu_respons.js`](../gee/uji_waktu_respons.js) di GEE Code Editor.

- **Beban `peta`:** komposit NDDI rata-rata bulan September untuk Kabupaten Sumenep, lalu dirata-ratakan untuk seluruh kabupaten pada skala 250 m.
- **Beban `grafik`:** rata-rata NDDI kotak uji 122,7 km² di Sumenep (bujur 113,80–113,90° BT, lintang 6,96–7,06° LS) untuk semua komposit 16 harian dalam satu tahun, pada skala 5.000 m.
- **Ulangan:** 5 kali untuk setiap tahun 2020–2024 dan setiap beban. Setiap ulangan dijalankan dalam mode `dingin`, yaitu ekspresi unik sehingga cache server tidak dapat dipakai, lalu dalam mode `hangat`, yaitu permintaan yang sama diulang. Jumlahnya 100 permintaan yang dikirim satu per satu.
- **Batas waktu ukur:** dari permintaan dikirim sampai hasil diterima di peramban. Waktu ini mencakup komputasi server dan transfer jaringan, tetapi tidak mencakup penggambaran di layar.
- **Perangkat:** laptop Acer Aspire A314-22 (AMD Ryzen 3 3250U, RAM 12 GB, Windows 11), Chrome 159, Wi-Fi rumah (sekitar 9 Mbps, latensi 13 ms saat dimuat).

| Kolom | Isi |
| --- | --- |
| `beban` | `peta` atau `grafik` |
| `tahun` | Tahun data (2020–2024) |
| `ulangan` | Nomor ulangan (1–5) |
| `mode` | `dingin` (tanpa cache) atau `hangat` (permintaan diulang) |
| `detik` | Waktu respons dalam detik |
| `hasil` | Untuk `peta`: rata-rata NDDI Kabupaten Sumenep. Untuk `grafik`: jumlah nilai yang diterima (`n=23`) |

### `uji_waktu_respons_bagianB_20261217.csv`: waktu yang dialami pengguna di ponsel

Dibuat dengan salinan uji aplikasi, [`gee/aplikasi_uji_waktu_hp.js`](../gee/aplikasi_uji_waktu_hp.js), yang mencatat waktu secara otomatis. Pengolahan datanya sama dengan aplikasi siswa.

- **Pengaturan:** September 2024, Kabupaten Sumenep, dan kotak uji 122,7 km² yang sama dengan Bagian A (grafik pada skala 5.000 m).
- **Ulangan:** 5 percobaan. Aplikasi dibuka ulang sebelum setiap percobaan tanpa menghapus cache peramban.
- **Batas waktu ukur peta:** dari tombol **TAMPILKAN KONDISI WILAYAH** ditekan sampai GEE melaporkan tidak ada lagi petak yang dimuat di semua lapisan (`Map.onTileLoaded`).
- **Batas waktu ukur grafik:** dari tombol **ANALISIS TREN AREA** ditekan sampai grafik tampil di layar.
- **Perangkat:** Samsung Galaxy A56 (SM-A566B), Android 17, Chrome 149.0.7827.102, data seluler 4G di Kabupaten Sumenep. Hasil fast.com sesaat setelah uji: unduh 40 Mbps, unggah 23 Mbps, latensi 54 ms (diam) dan 542 ms (dimuat).

| Kolom | Isi |
| --- | --- |
| `percobaan` | Nomor percobaan (1–5) |
| `aplikasi_dibuka` | Jam aplikasi dibuka (WIB) |
| `orientasi_layar` | `potret` atau `lanskap` |
| `peta_lapisan_dipasang_s` | Detik sampai lapisan peta ditambahkan |
| `peta_semua_petak_dimuat_s` | Detik sampai semua petak peta selesai dimuat |
| `peta_selesai_jam` | Jam hasil peta dicatat |
| `grafik_data_tiba_s` | Detik sampai data grafik tiba di ponsel |
| `grafik_tampil_s` | Detik sampai grafik tampil di layar |
| `jumlah_titik` | Jumlah titik pada grafik |
| `grafik_selesai_jam` | Jam hasil grafik dicatat |

## English

This folder holds the raw results of the DroughtMap Edu response-time tests run on 17 December 2026 (Western Indonesia Time, UTC+7). The timings are preliminary observations under the conditions recorded below. They do not show how the map performs when a whole class uses it at once.

### `uji_waktu_respons_bagianA_20261217.csv`: server response time

Produced with [`gee/uji_waktu_respons.js`](../gee/uji_waktu_respons.js) in the GEE Code Editor.

- **`peta` (map) workload:** the September mean NDDI composite of Sumenep Regency, reduced to its regional mean at 250 m.
- **`grafik` (chart) workload:** the mean NDDI of a fixed 122.7 km² test box in Sumenep (113.80–113.90° E, 6.96–7.06° S) for all 16-day composites of one year, at 5,000 m.
- **Runs:** 5 for each year from 2020 to 2024 and each workload. Each run was sent first in `dingin` (cold) mode, with a unique expression so that cached results could not be reused, and then in `hangat` (warm) mode as an identical repeat. In total, 100 requests were sent one at a time.
- **Timing boundaries:** from sending the request until the result reached the browser. This covers server computation and network transfer but not drawing on screen.
- **Device:** Acer Aspire A314-22 laptop (AMD Ryzen 3 3250U, 12 GB RAM, Windows 11), Chrome 159, home Wi-Fi (about 9 Mbps, 13 ms latency under load).

| Column | Content |
| --- | --- |
| `beban` | Workload: `peta` (map) or `grafik` (chart) |
| `tahun` | Data year (2020–2024) |
| `ulangan` | Run number (1–5) |
| `mode` | `dingin` (cold, no cache) or `hangat` (warm, repeated request) |
| `detik` | Response time in seconds |
| `hasil` | For `peta`: mean NDDI of Sumenep Regency. For `grafik`: number of values received (`n=23`) |

### `uji_waktu_respons_bagianB_20261217.csv`: user-perceived time on a smartphone

Produced with a test copy of the application, [`gee/aplikasi_uji_waktu_hp.js`](../gee/aplikasi_uji_waktu_hp.js), which records times automatically. Its data processing is the same as in the students' application.

- **Settings:** September 2024, Sumenep Regency and the same 122.7 km² test box as in Part A (chart at 5,000 m).
- **Runs:** 5 trials. The application was reopened before each trial without clearing the browser cache.
- **Map timing:** from pressing **TAMPILKAN KONDISI WILAYAH** until GEE reported no tiles left to load for any layer (`Map.onTileLoaded`).
- **Chart timing:** from pressing **ANALISIS TREN AREA** until the chart was on screen.
- **Device:** Samsung Galaxy A56 (SM-A566B), Android 17, Chrome 149.0.7827.102, 4G mobile data in Sumenep Regency. fast.com just after the test: 40 Mbps download, 23 Mbps upload, latency 54 ms idle and 542 ms under load.

| Column | Content |
| --- | --- |
| `percobaan` | Trial number (1–5) |
| `aplikasi_dibuka` | Time the application was opened (UTC+7) |
| `orientasi_layar` | Screen orientation: `potret` (portrait) or `lanskap` (landscape) |
| `peta_lapisan_dipasang_s` | Seconds until the map layers were added |
| `peta_semua_petak_dimuat_s` | Seconds until all map tiles had loaded |
| `peta_selesai_jam` | Time the map result was recorded |
| `grafik_data_tiba_s` | Seconds until the chart data reached the phone |
| `grafik_tampil_s` | Seconds until the chart was on screen |
| `jumlah_titik` | Number of points in the chart |
| `grafik_selesai_jam` | Time the chart result was recorded |

---

Data di folder ini dilisensikan dengan [CC BY 4.0](../LICENSE-CONTENT.md). / The data in this folder are licensed under [CC BY 4.0](../LICENSE-CONTENT.md).
