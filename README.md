# DroughtMap Edu

**Peta edukasi indikator kekeringan NDDI berbasis Google Earth Engine untuk pembelajaran geografi SMA**<br>
*An educational map of the NDDI drought indicator, built on Google Earth Engine, for senior secondary geography*

[![Portal](https://img.shields.io/badge/Portal-GitHub%20Pages-0b7285)](https://wahyukzain.github.io/Dashboard-Kekeringan/)
![Data](https://img.shields.io/badge/Data-MODIS%20MOD13Q1%202020%E2%80%932024-e67e22)
[![Kode: MIT](https://img.shields.io/badge/Kode%20%2F%20Code-MIT-blue)](LICENSE)
[![Konten: CC BY 4.0](https://img.shields.io/badge/Konten%20%2F%20Content-CC%20BY%204.0-lightgrey)](LICENSE-CONTENT.md)

**Bahasa:** [Bahasa Indonesia](#bahasa-indonesia) · [English](#english)

---

## Bahasa Indonesia

### Tentang

DroughtMap Edu adalah portal web pembelajaran yang menyematkan peta interaktif Google Earth Engine (GEE App). Peta menampilkan Normalized Difference Drought Index (NDDI) yang dihitung dari **data arsip** citra satelit MODIS (MOD13Q1) untuk bulan-bulan kemarau tahun 2020–2024. Siswa membuka peta di peramban ponsel atau komputer tanpa menulis kode dan tanpa akun GEE, karena semua pengolahan berjalan di server GEE.

Ada tiga cakupan wilayah yang perlu dibedakan:

- **Cakupan peta:** seluruh Provinsi Jawa Timur, dapat dipilih per kabupaten/kota (batas FAO GAUL 2015).
- **Konteks pembelajaran:** Pulau Madura (Bangkalan, Sampang, Pamekasan, dan Sumenep), yang menjadi fokus bahan bacaan dan tugas peta.
- **Lokasi uji coba:** satu sekolah di Kabupaten Sumenep.

> [!IMPORTANT]
> Peta ini menampilkan data arsip, **bukan pemantauan waktu nyata**. NDDI adalah indikator kondisi vegetasi dan kelembapan yang diturunkan dari citra satelit. Nilainya belum diperiksa dengan data kekeringan independen, sehingga peta ini **bukan** peta tervalidasi untuk kekeringan hidrologis, ketersediaan air, atau risiko bencana.

### Tautan

| Sumber | Alamat |
| --- | --- |
| Portal DroughtMap Edu | https://wahyukzain.github.io/Dashboard-Kekeringan/ |
| Kode sumber portal | https://github.com/wahyukzain/Dashboard-Kekeringan |

### Halaman portal

| Halaman | File | Isi |
| --- | --- | --- |
| Beranda | `index.html` | Pintu masuk ke semua halaman |
| Petunjuk Penggunaan | `petunjuk.html` | Cara memperbesar gambar, membaca materi, memakai peta, dan mengerjakan evaluasi |
| Materi | `materi.html` | Pengertian, jenis, dan penyebab kekeringan, serta karst Madura dan fenomena El Niño |
| Materi Mitigasi | `materi2.html` | Strategi mitigasi kekeringan di wilayah karst dan kearifan lokal Madura |
| Dashboard Peta | `dashboard.html` | Peta NDDI (GEE App dalam iframe), video tutorial, dan ringkasan metodologi |
| Evaluasi | `evaluasi.html` | Tautan kuis (Google Forms) untuk dipakai guru |
| Tentang | `tentang.html` | Capaian dan tujuan pembelajaran Fase F serta tim pengembang |

### Cara memakai peta

1. Buka halaman **Dashboard Peta** di portal.
2. **Langkah 1, pilih periode.** Pilih tahun (2020–2024) dan salah satu dari empat bulan: Mei (awal kemarau), Agustus (awal puncak kemarau), September (bulan paling kering), atau Oktober (akhir kemarau).
3. **Langkah 2, pilih lokasi.** Pilih *Seluruh Jawa Timur* atau satu kabupaten/kota, lalu tekan **TAMPILKAN KONDISI WILAYAH**. Warna merah menunjukkan NDDI tinggi (lebih kering), dan hijau menunjukkan NDDI rendah (lebih basah).
4. **Langkah 3, ambil sampel area.** Gambar area dengan tombol **Kotak** atau **Polygon**. Tekan **Geser Peta** untuk menggeser peta tanpa menggambar, dan **Hapus Kotak** untuk mengulang.
5. Tekan **ANALISIS TREN AREA** di kiri bawah peta. Grafik menampilkan rata-rata NDDI area tersebut untuk setiap komposit 16 harian pada tahun yang dipilih.

### Keterkaitan fitur dengan tugas belajar

Tujuan pembelajaran (TP) mengikuti halaman Tentang: TP 1 menjelaskan konsep, jenis, dan penyebab kekeringan; TP 2 menginterpretasikan kondisi kekeringan dari NDDI; TP 3 menganalisis pola spasial dan membaca grafik temporal; TP 4 menyimpulkan dan mengevaluasi dampak kekeringan.

| Fitur | Tugas belajar | TP |
| --- | --- | --- |
| Memilih bulan dan tahun | Membandingkan kondisi antarbulan kemarau dan antartahun | 2, 3 |
| Memilih kabupaten/kota | Menemukan wilayah yang tampak paling kering dan mengaitkannya dengan faktor geografis | 2, 3 |
| Menggambar area dan menampilkan grafik | Membandingkan perubahan NDDI di daerah sendiri sepanjang tahun dengan pengalaman siswa | 2, 3 |
| Materi bacaan | Menjelaskan jenis dan penyebab kekeringan di Madura | 1 |
| Diskusi kelompok dengan lembar kerja | Menyimpulkan dampak kekeringan berdasarkan data dan merumuskan langkah mitigasi | 4 |

Keterkaitan ini berasal dari rancangan media dan belum dinilai secara terpisah. Area merah sebaiknya dipakai sebagai bahan pertanyaan dan penyelidikan, bukan sebagai kesimpulan tentang ketersediaan air.

### Data dan pengolahan

| Komponen | Keterangan |
| --- | --- |
| Produk satelit | MODIS Terra Vegetation Indices 16-Day L3 Global 250 m, Collection 6.1 (MOD13Q1) |
| ID koleksi GEE | `MODIS/061/MOD13Q1` |
| Band | `NDVI`, `sur_refl_b02` (inframerah dekat, 858 nm), `sur_refl_b07` (inframerah gelombang pendek, 2130 nm) |
| Faktor skala | 0,0001 untuk ketiga band |
| Tahun | 2020–2024 |
| Bulan pada peta | Mei, Agustus, September, Oktober |
| Batas wilayah | FAO GAUL 2015, level 1 (Jawa Timur) dan level 2 (kabupaten/kota) |
| Komposit peta | Rata-rata satu atau dua komposit 16 harian yang dimulai pada bulan dan tahun terpilih, lalu dipotong ke batas wilayah |
| Resolusi peta | 250 m |
| Grafik tren | Rata-rata NDDI area yang digambar untuk setiap komposit dalam satu tahun (sekitar 23 nilai), pada skala 5.000 m |
| Tampilan warna | Gradasi kontinu dari 0,2 (hijau tua) sampai 0,8 (merah) |
| Masker | Tidak ada masker awan, kualitas, atau air. Lapisan SummaryQA tidak dipakai |

Untuk setiap komposit, NDWI dan NDDI dihitung sebagai berikut (Gu et al., 2007), dengan ρ adalah reflektansi permukaan pada panjang gelombang (nm) di subskrip. Nilai NDDI yang lebih tinggi menunjukkan kondisi yang lebih kering.

```math
\mathrm{NDWI} = \frac{\rho_{858} - \rho_{2130}}{\rho_{858} + \rho_{2130}}
\qquad
\mathrm{NDDI} = \frac{\mathrm{NDVI} - \mathrm{NDWI}}{\mathrm{NDVI} + \mathrm{NDWI}}
```

Empat bulan pada peta ditetapkan peneliti mengikuti musim kemarau Indonesia bagian selatan, yang berlangsung sekitar Mei sampai September dan paling kering pada Juli sampai September (Aldrian & Susanto, 2003). Bulan-bulan itu tidak diturunkan dari data hujan setempat.

### Skrip GEE dan data uji waktu

| File | Isi |
| --- | --- |
| [`gee/skrip_gee_dashboard_kekeringan.js`](gee/skrip_gee_dashboard_kekeringan.js) | Skrip lengkap GEE App yang dipakai siswa |
| [`gee/uji_waktu_respons.js`](gee/uji_waktu_respons.js) | Uji waktu respons server di GEE Code Editor (Bagian A) |
| [`gee/aplikasi_uji_waktu_hp.js`](gee/aplikasi_uji_waktu_hp.js) | Salinan uji aplikasi dengan pencatat waktu otomatis untuk ponsel (Bagian B) |
| [`data/`](data/) | Hasil mentah kedua uji (CSV) beserta kondisi uji dan keterangan kolom |

Untuk menjalankan atau memeriksa skrip, buka https://code.earthengine.google.com dengan akun GEE, buat skrip baru, tempel isi file, lalu tekan **Run**. Siswa tidak perlu melakukan ini karena mereka memakai GEE App yang sudah diterbitkan.

### Batasan

- **Data arsip.** Peta menampilkan observasi yang sudah tersimpan, bukan pemantauan waktu nyata.
- **Belum divalidasi.** NDDI belum dibandingkan dengan Standardized Precipitation Index dari BMKG atau laporan kekeringan BPBD. NDDI dikembangkan untuk padang rumput dan belum dievaluasi untuk lahan kering, perbukitan karst, dan tambak garam di Madura.
- **Legenda.** Lima label legenda (dari *Sangat Kering* sampai *Sangat Basah/Hutan*) adalah alat bantu membaca, bukan kelas kekeringan yang terkalibrasi. Tidak ada ambang batas kelas.
- **Penyebut mendekati nol.** Kasus ini tidak ditangani secara khusus, dan GEE memberi nilai 0 bila penyebut tepat nol. Nilai di atas air, lahan terbuka, permukiman, dan sisa awan tidak stabil dan sebaiknya tidak ditafsirkan.
- **Skala grafik.** Grafik dihitung pada skala 5.000 m, sehingga detail 250 m hilang dan area kecil hanya diwakili beberapa sel 5.000 m. Setiap grafik mencakup satu tahun, dan tidak ada deret 2020–2024 yang bersambung.
- **Kinerja.** Pada uji awal dengan satu ponsel dan jaringan seluler, grafik tampil dalam beberapa detik, sedangkan peta lengkap lebih lama, terutama saat pertama dibuka. Peta belum diuji saat satu kelas membukanya bersamaan, dan memerlukan koneksi internet.

### Penelitian terkait

Media ini dikembangkan dengan model ADDIE pada tahun 2026. Satu ahli media dan satu ahli materi menilai kevalidan sebelum uji coba. Satu guru geografi dan 32 siswa kelas XI di satu sekolah di Sumenep menilai kepraktisan setelah satu kali uji coba di kelas pada Mei 2026. Penilaian tersebut adalah persepsi setelah pemakaian. Penelitian ini tidak memakai pre-test, post-test, atau kelas pembanding, sehingga tidak mengukur peningkatan hasil belajar. Kuis di halaman Evaluasi tidak dipakai sebagai data dalam penelitian tersebut.

### Versi

Repositori ini memuat satu versi terkini tanpa rilis terpisah. Revisi setelah uji coba mengubah panel kontrol peta dan gambar portal, tetapi tidak mengubah pengolahan data. Pada 18 Desember 2026 teks portal diperbaiki agar sesuai dengan data yang dipakai, yaitu data arsip MODIS, dua tautan foto di halaman mitigasi diperbaiki, dan skrip GEE, data uji waktu, serta lisensi ditambahkan, tanpa mengubah pengolahan data. Uji waktu respons pada 17 Desember 2026 memakai pengolahan data yang sama.

### Struktur repositori

```text
Dashboard-Kekeringan/
├── index.html        Beranda
├── petunjuk.html     Petunjuk penggunaan
├── materi.html       Materi: kekeringan di Pulau Madura
├── materi2.html      Materi: mitigasi kekeringan di wilayah karst
├── dashboard.html    Halaman peta (GEE App dalam iframe)
├── evaluasi.html     Tautan kuis
├── tentang.html      Capaian, tujuan pembelajaran, dan tim
├── materi.js         Interaksi halaman materi
├── *.css             Gaya tampilan tiap halaman
├── assets/images/    Gambar yang dipakai halaman portal
├── gee/              Skrip GEE App dan skrip uji waktu respons
├── data/             Hasil uji waktu respons (CSV) dan keterangannya
├── LICENSE           Lisensi MIT untuk kode
├── LICENSE-CONTENT.md  Lisensi CC BY 4.0 untuk konten
└── *.png, *.jpeg     Salinan gambar di folder utama (tidak dirujuk halaman)
```

### Menjalankan secara lokal

Portal adalah situs statis (HTML, CSS, dan JavaScript) tanpa proses build.

```bash
git clone https://github.com/wahyukzain/Dashboard-Kekeringan.git
cd Dashboard-Kekeringan
python -m http.server 8000
```

Buka `http://localhost:8000` di peramban. Peta tetap memerlukan internet karena dimuat dari Google Earth Engine.

### Sitasi

Jika Anda memakai portal atau peta ini, mohon sitasi artikel berikut. Artikel ini sedang dalam proses penelaahan (*under review*) di jurnal *Discover Education*. Sitasi akan diperbarui dengan volume, nomor artikel, dan DOI setelah terbit.

> Zain, M. W. K., Purwanto, Tanjung, A., & Purba, C. T. (2026). Developing an interactive digital map using Google Earth Engine to support drought disaster education for senior high school students in the Madura region of Indonesia. *Discover Education*. Naskah sedang ditelaah (*under review*).

```bibtex
@unpublished{zain2026droughtmap,
  author = {Zain, Moh. Wahyu Kurniawan and Purwanto and Tanjung, Ardyanto and Purba, Corrie Teresia},
  title  = {Developing an Interactive Digital Map Using Google Earth Engine to Support Drought Disaster Education for Senior High School Students in the Madura Region of Indonesia},
  note   = {Manuscript under review, Discover Education},
  year   = {2026}
}
```

### Sumber data dan rujukan

- Didan, K. (2021). *MODIS/Terra Vegetation Indices 16-Day L3 Global 250m SIN Grid V061* [Data set]. NASA EOSDIS Land Processes DAAC. https://doi.org/10.5067/MODIS/MOD13Q1.061
- Food and Agriculture Organization of the United Nations. (2015). *Global Administrative Unit Layers (GAUL) 2015* [Data set]. https://developers.google.com/earth-engine/datasets/catalog/FAO_GAUL_2015_level2
- Gorelick, N., Hancher, M., Dixon, M., Ilyushchenko, S., Thau, D., & Moore, R. (2017). Google Earth Engine: Planetary-scale geospatial analysis for everyone. *Remote Sensing of Environment, 202*, 18–27. https://doi.org/10.1016/j.rse.2017.06.031
- Gu, Y., Brown, J. F., Verdin, J. P., & Wardlow, B. (2007). A five-year analysis of MODIS NDVI and NDWI for grassland drought assessment over the central Great Plains of the United States. *Geophysical Research Letters, 34*(6), L06407. https://doi.org/10.1029/2006GL029127
- Aldrian, E., & Dwi Susanto, R. (2003). Identification of three dominant rainfall regions within Indonesia and their relationship to sea surface temperature. *International Journal of Climatology, 23*(12), 1435–1452. https://doi.org/10.1002/joc.950

### Lisensi

- **Kode** (HTML, CSS, JavaScript, dan skrip GEE): [MIT](LICENSE).
- **Konten** (teks materi dan petunjuk, README, data uji waktu, dan gambar buatan pengembang): [CC BY 4.0](LICENSE-CONTENT.md).
- **Tidak termasuk:** foto anggota tim, logo, gambar dari pihak lain, data MODIS, batas FAO GAUL, peta dasar Google, serta pustaka dan fon pihak ketiga. Bagian ini tetap mengikuti hak cipta atau ketentuan pemiliknya. Rinciannya ada di [LICENSE-CONTENT.md](LICENSE-CONTENT.md).

### Tim

| Nama | Peran |
| --- | --- |
| Moh. Wahyu Kurniawan Zain | Peneliti dan pengembang, Pendidikan Geografi, Universitas Negeri Malang |
| Dr. Purwanto, S.Pd., M.Si. | Dosen pembimbing, Universitas Negeri Malang |
| Dr. Novika Adi Wibowo, S.Pd., M.Pd. | Validator media |
| Mochammad Tri Herwanto, M.Pd., Gr. | Validator materi |

Terima kasih kepada guru geografi dan siswa sekolah mitra di Sumenep yang ikut serta dalam uji coba.

---

## English

### About

DroughtMap Edu is a learning web portal that embeds an interactive Google Earth Engine map (GEE App). The map shows the Normalized Difference Drought Index (NDDI) computed from **archived** MODIS satellite imagery (MOD13Q1) for dry-season months of 2020–2024. Students open the map in a phone or computer browser without writing code or signing in to GEE, because all processing runs on GEE servers.

Three spatial extents should be kept apart:

- **Map coverage:** the whole of East Java Province, selectable by regency or city (FAO GAUL 2015 boundaries).
- **Teaching context:** Madura Island (Bangkalan, Sampang, Pamekasan and Sumenep), the focus of the reading materials and map tasks.
- **Trial site:** one school in Sumenep Regency.

> [!IMPORTANT]
> The map shows archived observations and is **not a real-time monitoring system**. NDDI is a satellite-derived indicator of vegetation and moisture conditions. It has not been checked against independent drought evidence, so the map is **not** a validated map of hydrological drought, water availability or disaster risk.

### Links

| Resource | Address |
| --- | --- |
| DroughtMap Edu portal | https://wahyukzain.github.io/Dashboard-Kekeringan/ |
| Portal source code | https://github.com/wahyukzain/Dashboard-Kekeringan |

### Portal pages

The portal is written in Indonesian.

| Page | File | Content |
| --- | --- | --- |
| Home (Beranda) | `index.html` | Entry point to all pages |
| User guide (Petunjuk Penggunaan) | `petunjuk.html` | How to enlarge images, read the materials, use the map and complete the evaluation |
| Materials (Materi) | `materi.html` | Definition, types and causes of drought, Madura's karst and El Niño |
| Mitigation (Materi Mitigasi) | `materi2.html` | Drought mitigation in karst areas and local practices in Madura |
| Map dashboard (Dashboard Peta) | `dashboard.html` | NDDI map (GEE App in an iframe), video tutorial and a short methods note |
| Evaluation (Evaluasi) | `evaluasi.html` | Quiz links (Google Forms) for teachers |
| About (Tentang) | `tentang.html` | Phase F learning outcome, learning objectives and the team |

### Using the map

1. Open the **Dashboard Peta** (map dashboard) page of the portal.
2. **Step 1, choose a period.** Select a year (2020–2024) and one of four months: May (onset of the dry season), August (start of its peak), September (driest month) or October (end of the dry season).
3. **Step 2, choose a location.** Select *Seluruh Jawa Timur* (all of East Java) or one regency or city, then press **TAMPILKAN KONDISI WILAYAH** (show conditions). Red shows high NDDI (drier) and green shows low NDDI (wetter).
4. **Step 3, sample an area.** Draw an area with **Kotak** (rectangle) or **Polygon**. Press **Geser Peta** to pan without drawing and **Hapus Kotak** to start again.
5. Press **ANALISIS TREN AREA** (area trend analysis) at the lower left of the map. The chart shows the mean NDDI of the area for each 16-day composite of the selected year.

### Features and learning tasks

The learning objectives (LO) follow the About page: LO 1 explain the concept, types and causes of drought; LO 2 interpret drought conditions from NDDI; LO 3 analyse spatial patterns and read temporal charts; LO 4 draw conclusions about and evaluate the impacts of drought.

| Feature | Learning task | LO |
| --- | --- | --- |
| Choosing a month and year | Compare conditions between dry-season months and between years | 2, 3 |
| Choosing a regency or city | Locate the areas that appear driest and relate them to geographical factors | 2, 3 |
| Drawing an area and charting it | Compare how NDDI in the home area changes through a year with students' own experience | 2, 3 |
| Reading materials | Explain the types and causes of drought in Madura | 1 |
| Group discussion with a worksheet | Draw conclusions about drought impacts from the data and propose mitigation steps | 4 |

This alignment follows from the design and has not been assessed separately. Red areas are best used as prompts for inquiry rather than as verdicts on water supply.

### Data and processing

| Component | Details |
| --- | --- |
| Satellite product | MODIS Terra Vegetation Indices 16-Day L3 Global 250 m, Collection 6.1 (MOD13Q1) |
| GEE collection ID | `MODIS/061/MOD13Q1` |
| Bands | `NDVI`, `sur_refl_b02` (near infrared, 858 nm), `sur_refl_b07` (shortwave infrared, 2130 nm) |
| Scale factor | 0.0001 for all three bands |
| Years | 2020–2024 |
| Map months | May, August, September, October |
| Boundaries | FAO GAUL 2015, level 1 (East Java) and level 2 (regencies and cities) |
| Map composite | Mean of the one or two 16-day composites that begin in the selected month and year, clipped to the boundary |
| Map resolution | 250 m |
| Trend chart | Mean NDDI of the drawn area for each composite of one year (about 23 values), at a scale of 5,000 m |
| Colour ramp | Continuous, from 0.2 (dark green) to 0.8 (red) |
| Masking | No cloud, quality or water mask. The SummaryQA layer is not used |

For each composite, NDWI and NDDI are computed as follows (Gu et al., 2007), where ρ is surface reflectance at the wavelength (nm) in the subscript. Higher NDDI indicates drier conditions.

```math
\mathrm{NDWI} = \frac{\rho_{858} - \rho_{2130}}{\rho_{858} + \rho_{2130}}
\qquad
\mathrm{NDDI} = \frac{\mathrm{NDVI} - \mathrm{NDWI}}{\mathrm{NDVI} + \mathrm{NDWI}}
```

The four months were set by the researcher to follow the dry season of southern Indonesia, which lasts from about May to September and is driest from July to September (Aldrian & Susanto, 2003). They were not derived from local rainfall data.

### GEE scripts and response-time data

| File | Content |
| --- | --- |
| [`gee/skrip_gee_dashboard_kekeringan.js`](gee/skrip_gee_dashboard_kekeringan.js) | Full script of the GEE App used by students |
| [`gee/uji_waktu_respons.js`](gee/uji_waktu_respons.js) | Server response-time test in the GEE Code Editor (Part A) |
| [`gee/aplikasi_uji_waktu_hp.js`](gee/aplikasi_uji_waktu_hp.js) | Test copy of the application with an automatic timer for smartphones (Part B) |
| [`data/`](data/) | Raw results of both tests (CSV), with test conditions and column descriptions |

To run or inspect a script, open https://code.earthengine.google.com with a GEE account, create a new script, paste the file contents and press **Run**. Students do not need to do this, because they use the published GEE App.

### Limitations

- **Archived data.** The map shows stored observations, not real-time monitoring.
- **Not validated.** NDDI has not been compared with the Standardized Precipitation Index of the Indonesian meteorological agency (BMKG) or with drought reports of regional disaster agencies (BPBD). NDDI was developed for grasslands and has not been evaluated for Madura's dryland farming, karst uplands and salt ponds.
- **Legend.** The five legend labels (from *Sangat Kering*, very dry, to *Sangat Basah/Hutan*, very wet or forest) are reading aids, not calibrated drought classes. No class thresholds are defined.
- **Near-zero denominators.** These are not handled separately, and GEE returns 0 where a denominator is exactly zero. Values over water, bare or built-up surfaces and residual cloud are unstable and should not be interpreted.
- **Chart scale.** The chart is computed at 5,000 m, so the 250 m detail is lost and a small area is represented by only a few 5,000 m cells. Each chart covers one year, and no continuous 2020–2024 series is built.
- **Performance.** In preliminary tests on one phone over mobile data, the chart appeared within a few seconds, whereas the full map took longer, especially on first use. The map has not been tested with a whole class using it at once, and it needs an internet connection.

### Related study

The medium was developed with the ADDIE model in 2026. One media expert and one content expert rated its validity before the trial. One geography teacher and 32 Grade XI students at one school in Sumenep rated its practicality after a single classroom trial in May 2026. These ratings are post-use perceptions. The study used no pre-test, post-test or comparison group, so it does not measure learning gains. The quizzes on the Evaluation page were not used as data in that study.

### Version

This repository holds a single current version without separate releases. Revisions after the trial changed the map's control panel and the portal images but not the data processing. On 18 December 2026 the portal text was corrected to match the data used, namely archived MODIS data, two photo links on the mitigation page were fixed, and the GEE scripts, response-time data and licenses were added, without changing the data processing. The response-time tests on 17 December 2026 used the same data processing.

### Repository structure

```text
Dashboard-Kekeringan/
├── index.html        Home
├── petunjuk.html     User guide
├── materi.html       Materials: drought in Madura
├── materi2.html      Materials: drought mitigation in karst areas
├── dashboard.html    Map page (GEE App in an iframe)
├── evaluasi.html     Quiz links
├── tentang.html      Learning outcome, objectives and team
├── materi.js         Interactions on the materials page
├── *.css             Page styles
├── assets/images/    Images used by the portal pages
├── gee/              GEE App script and response-time test scripts
├── data/             Response-time results (CSV) and their description
├── LICENSE           MIT license for the code
├── LICENSE-CONTENT.md  CC BY 4.0 license for the content
└── *.png, *.jpeg     Copies of images in the root folder (not referenced by pages)
```

### Running locally

The portal is a static site (HTML, CSS and JavaScript) with no build step.

```bash
git clone https://github.com/wahyukzain/Dashboard-Kekeringan.git
cd Dashboard-Kekeringan
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. The map still needs an internet connection because it loads from Google Earth Engine.

### Citation

If you use the portal or the map, please cite the following article. It is currently under review at *Discover Education*. The citation will be updated with the volume, article number and DOI after publication.

> Zain, M. W. K., Purwanto, Tanjung, A., & Purba, C. T. (2026). Developing an interactive digital map using Google Earth Engine to support drought disaster education for senior high school students in the Madura region of Indonesia. *Discover Education*. Manuscript under review.

```bibtex
@unpublished{zain2026droughtmap,
  author = {Zain, Moh. Wahyu Kurniawan and Purwanto and Tanjung, Ardyanto and Purba, Corrie Teresia},
  title  = {Developing an Interactive Digital Map Using Google Earth Engine to Support Drought Disaster Education for Senior High School Students in the Madura Region of Indonesia},
  note   = {Manuscript under review, Discover Education},
  year   = {2026}
}
```

### Data sources and references

See the list under [Sumber data dan rujukan](#sumber-data-dan-rujukan) above. It covers the MOD13Q1 dataset (Didan, 2021), FAO GAUL 2015, Google Earth Engine (Gorelick et al., 2017), NDDI (Gu et al., 2007) and the dry-season months (Aldrian & Susanto, 2003).

### License

- **Code** (HTML, CSS, JavaScript and GEE scripts): [MIT](LICENSE).
- **Content** (reading materials and guides, READMEs, response-time data and images created by the developer): [CC BY 4.0](LICENSE-CONTENT.md).
- **Excluded:** photographs of the team, the logo, third-party images, MODIS data, FAO GAUL boundaries, Google basemaps and third-party libraries and fonts. These remain subject to the copyright or terms of their owners. See [LICENSE-CONTENT.md](LICENSE-CONTENT.md) for details.

### Team

| Name | Role |
| --- | --- |
| Moh. Wahyu Kurniawan Zain | Researcher and developer, Geography Education, Universitas Negeri Malang |
| Dr. Purwanto, S.Pd., M.Si. | Supervisor, Universitas Negeri Malang |
| Dr. Novika Adi Wibowo, S.Pd., M.Pd. | Media validator |
| Mochammad Tri Herwanto, M.Pd., Gr. | Content validator |

We thank the geography teacher and students of the partner school in Sumenep who took part in the trial.
