// ===================================================================================
// UJI WAKTU RESPONS (BAGIAN A, DI GEE CODE EDITOR)
// Dipakai pada 17 Desember 2026. Hasilnya: data/uji_waktu_respons_bagianA_20261217.csv.
//
// Skrip ini mengulang dua beban kerja aplikasi dengan rumus dan pengaturan yang SAMA
// dengan skrip aplikasi (skrip_gee_dashboard_kekeringan.js):
//   Beban 1 (peta wilayah): rata-rata komposit NDDI bulan terpilih, dipotong ke batas
//            kabupaten, lalu dihitung nilai rata-ratanya di kabupaten itu.
//   Beban 2 (grafik tren) : rata-rata NDDI area uji untuk SEMUA komposit 16 harian dalam
//            satu tahun, pada skala 5.000 m (sama dengan ui.Chart di aplikasi).
//
// Waktu diukur dari saat permintaan dikirim sampai hasil diterima kembali di peramban
// (Date.now() sebelum evaluate() dan di dalam callback-nya).
//
// Setiap percobaan dijalankan dua kali berurutan:
//   "dingin" = permintaan dengan ekspresi unik (ditambah nol yang berbeda tiap percobaan),
//              sehingga server GEE tidak bisa memakai hasil cache;
//   "hangat" = permintaan yang persis sama dikirim lagi, sehingga cache server bisa dipakai.
// Penambahan nol tidak mengubah nilai NDDI.
//
// CARA PAKAI: buka https://code.earthengine.google.com, tempel skrip ini, tekan Run,
// lalu tunggu sampai muncul "SELESAI" di tab Console (beberapa menit). Jangan membuka tab
// lain yang berat selama uji berjalan. Salin teks CSV di akhir Console ke file .csv.
// ===================================================================================

// --- PENGATURAN UJI (boleh diubah, lalu catat perubahannya) ---
var JUMLAH_ULANGAN = 5;                   // ulangan per tahun per beban
var DAFTAR_TAHUN = [2020, 2021, 2022, 2023, 2024];
var BULAN_PETA = 9;                       // September
var NAMA_KABUPATEN = 'Sumenep';           // wilayah beban 1
var SKALA_PETA = 250;                     // resolusi asli MOD13Q1 (m)
var SKALA_GRAFIK = 5000;                  // sama dengan aplikasi (m)
// Area uji beban 2: kotak tetap kira-kira 11 x 11 km di Kabupaten Sumenep.
// Catat luasnya dari Console (baris "Luas area uji").
var AREA_UJI = ee.Geometry.Rectangle([113.80, -7.06, 113.90, -6.96]);

// --- DATA (sama dengan aplikasi) ---
var kabKota = ee.FeatureCollection('FAO/GAUL/2015/level2')
  .filter(ee.Filter.eq('ADM1_NAME', 'Jawa Timur'));
var kabupaten = kabKota.filter(ee.Filter.eq('ADM2_NAME', NAMA_KABUPATEN));

// Rumus NDDI sama dengan aplikasi; "nol" hanya dipakai untuk membuat ekspresi unik.
function buatHitungNDDI(nol) {
  return function(img) {
    var nir = img.select('sur_refl_b02').multiply(0.0001);
    var swir = img.select('sur_refl_b07').multiply(0.0001);
    var ndvi = img.select('NDVI').multiply(0.0001);
    var ndwi = nir.subtract(swir).divide(nir.add(swir));
    var nddi = ndvi.subtract(ndwi).divide(ndvi.add(ndwi))
      .add(ee.Image.constant(nol).multiply(0))
      .rename('NDDI');
    return nddi.copyProperties(img, ['system:time_start']);
  };
}

function bebanPeta(thn, nol) {
  var citra = ee.ImageCollection('MODIS/061/MOD13Q1')
    .filter(ee.Filter.calendarRange(thn, thn, 'year'))
    .filter(ee.Filter.calendarRange(BULAN_PETA, BULAN_PETA, 'month'))
    .map(buatHitungNDDI(nol))
    .mean()
    .clip(kabupaten);
  return citra.reduceRegion({
    reducer: ee.Reducer.mean(),
    geometry: kabupaten.geometry(),
    scale: SKALA_PETA,
    maxPixels: 1e9
  }).get('NDDI');
}

function bebanGrafik(thn, nol) {
  var koleksi = ee.ImageCollection('MODIS/061/MOD13Q1')
    .filter(ee.Filter.calendarRange(thn, thn, 'year'))
    .map(buatHitungNDDI(nol));
  return koleksi.map(function(img) {
    var nilai = img.reduceRegion({
      reducer: ee.Reducer.mean(),
      geometry: AREA_UJI,
      scale: SKALA_GRAFIK
    });
    return ee.Feature(null, {NDDI: nilai.get('NDDI')});
  }).aggregate_array('NDDI');
}

// --- DAFTAR PERCOBAAN ---
var tugas = [];
var nomorUnik = 1;
['peta', 'grafik'].forEach(function(beban) {
  DAFTAR_TAHUN.forEach(function(thn) {
    for (var u = 1; u <= JUMLAH_ULANGAN; u++) {
      var nol = nomorUnik++;
      tugas.push({beban: beban, tahun: thn, ulangan: u, mode: 'dingin', nol: nol});
      tugas.push({beban: beban, tahun: thn, ulangan: u, mode: 'hangat', nol: nol});
    }
  });
});

var baris = ['beban,tahun,ulangan,mode,detik,hasil'];
var catatan = [];

function ringkas(nilai) {
  if (nilai === null || nilai === undefined) return 'kosong';
  if (typeof nilai === 'number') return nilai.toFixed(3);
  if (nilai.length !== undefined) return 'n=' + nilai.length;
  return String(nilai);
}

function jalankan(i) {
  if (i >= tugas.length) { selesai(); return; }
  var t = tugas[i];
  var objek = (t.beban === 'peta') ? bebanPeta(t.tahun, t.nol) : bebanGrafik(t.tahun, t.nol);
  var mulai = Date.now();
  objek.evaluate(function(hasil, galat) {
    var detik = (Date.now() - mulai) / 1000;
    var isi = galat ? ('GALAT: ' + galat) : ringkas(hasil);
    baris.push([t.beban, t.tahun, t.ulangan, t.mode, detik.toFixed(3), '"' + isi + '"'].join(','));
    catatan.push({beban: t.beban, mode: t.mode, detik: detik, galat: !!galat});
    print((i + 1) + '/' + tugas.length + ' ' + t.beban + ' ' + t.tahun + ' #' + t.ulangan +
          ' ' + t.mode + ': ' + detik.toFixed(3) + ' s (' + isi + ')');
    jalankan(i + 1);
  });
}

function selesai() {
  print('===== RINGKASAN (detik) =====');
  ['peta', 'grafik'].forEach(function(beban) {
    ['dingin', 'hangat'].forEach(function(mode) {
      var d = catatan.filter(function(c) { return c.beban === beban && c.mode === mode && !c.galat; })
                     .map(function(c) { return c.detik; }).sort(function(a, b) { return a - b; });
      var galat = catatan.filter(function(c) { return c.beban === beban && c.mode === mode && c.galat; }).length;
      if (d.length === 0) { print(beban + ' ' + mode + ': tidak ada data, galat = ' + galat); return; }
      var rata = d.reduce(function(a, b) { return a + b; }, 0) / d.length;
      var sd = Math.sqrt(d.reduce(function(a, b) { return a + (b - rata) * (b - rata); }, 0) / Math.max(d.length - 1, 1));
      var median = (d.length % 2) ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2;
      print(beban + ' ' + mode + ': n = ' + d.length + ', rata-rata = ' + rata.toFixed(3) +
            ', SD = ' + sd.toFixed(3) + ', median = ' + median.toFixed(3) +
            ', min = ' + d[0].toFixed(3) + ', maks = ' + d[d.length - 1].toFixed(3) + ', galat = ' + galat);
    });
  });
  print('===== CSV (salin semua baris di bawah ini) =====');
  print(baris.join('\n'));
  print('SELESAI');
}

// --- INFO PENGATURAN, LALU MULAI ---
print('Tanggal dan jam uji: ' + new Date().toString());
var infoPeramban = 'tidak terbaca (catat manual)';
try { infoPeramban = navigator.userAgent; } catch (e) {}
print('Peramban: ' + infoPeramban);
print('Ulangan: ' + JUMLAH_ULANGAN + '; bulan peta: ' + BULAN_PETA + '; kabupaten: ' + NAMA_KABUPATEN +
      '; skala peta: ' + SKALA_PETA + ' m; skala grafik: ' + SKALA_GRAFIK + ' m');
kabupaten.size().evaluate(function(n) {
  if (n !== 1) { print('PERIKSA: kabupaten "' + NAMA_KABUPATEN + '" ditemukan ' + n + ' kali. Uji dihentikan.'); return; }
  AREA_UJI.area(1).divide(1e6).evaluate(function(km2) {
    print('Luas area uji (km2): ' + km2.toFixed(1));
    print('Jumlah permintaan: ' + tugas.length + '. Mulai...');
    jalankan(0);
  });
});
