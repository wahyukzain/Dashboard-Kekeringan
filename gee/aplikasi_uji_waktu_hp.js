// ===================================================================================
// SALINAN UJI: DASHBOARD KONDISI KEKERINGAN JAWA TIMUR (NDDI) + PENGUKUR WAKTU OTOMATIS
// ===================================================================================
// Dipakai pada 17 Desember 2026 untuk uji waktu respons di ponsel (Bagian B).
// Hasilnya: data/uji_waktu_respons_bagianB_20261217.csv.
//
// Isi aplikasi ini sama dengan skrip_gee_dashboard_kekeringan.js (aplikasi siswa).
// Perbedaannya hanya pada baris bertanda [UJI]:
//   1. Panel "UJI WAKTU" di atas panel kiri, yang mencatat waktu secara otomatis.
//   2. Pilihan awal diatur ke 2024, September, Sumenep (sama di setiap percobaan).
//   3. Peta tidak digambar otomatis saat aplikasi dibuka, supaya percobaan dimulai
//      dari peta kosong.
//   4. Area grafik sudah tergambar: kotak uji tetap 122,7 km² di Sumenep, sama dengan
//      Bagian A, sehingga tidak perlu menggambar dengan jari.
//   5. Grafik dibuat dari tabel data yang dihitung dengan cara yang menurut dokumentasi
//      GEE menghasilkan grafik yang sama dengan ui.Chart.image.series
//      (https://developers.google.com/earth-engine/guides/charts_datatable).
//      Cara ini dipakai karena ui.Chart.image.series tidak memberi tanda saat datanya tiba.
//
// Cara kerja pengukur:
//   PETA   mulai: saat tombol TAMPILKAN KONDISI WILAYAH ditekan.
//          selesai: saat semua lapisan peta melaporkan 0 petak yang masih dimuat
//          (Map.onTileLoaded). Agar tidak berhenti terlalu cepat, pengukur menunggu
//          10 detik tanpa petak baru sebelum menetapkan hasil. Waktu tunggu itu
//          TIDAK ikut dihitung.
//   GRAFIK mulai: saat tombol ANALISIS TREN AREA ditekan.
//          selesai: saat data grafik sudah diterima di HP dan grafik dipasang di layar.
//
// Jangan menyentuh atau menggeser peta selama pengukuran berjalan.
// Aplikasi ini terpisah dari aplikasi siswa. Hapus setelah uji selesai bila tidak diperlukan.
// ===================================================================================

// --- [UJI] PENGATURAN UJI ---
var TAHUN_UJI = '2024';
var BULAN_UJI = 'September (Paling Kering)';
var WILAYAH_UJI = 'Sumenep';
var AREA_UJI = ee.Geometry.Rectangle([113.80, -7.06, 113.90, -6.96]); // sama dengan Bagian A
var JEDA_TENANG_MS = 10000; // tunggu 10 detik tanpa petak baru sebelum hasil peta ditetapkan
var BATAS_MS = 120000;      // percobaan dianggap gagal bila lebih dari 120 detik

// --- 1. PENGATURAN TAMPILAN (GAYA) ---
var styles = {
  title: {fontSize: '20px', fontWeight: 'bold', color: '#e67e22', textAlign: 'center', margin: '10px 0 5px 0'},
  subtitle: {fontSize: '12px', textAlign: 'center', color: '#7f8c8d', margin: '0 0 10px 0'},
  stepTitle: {fontSize: '16px', fontWeight: 'bold', color: '#e67e22', margin: '15px 0 5px 0'},
  explanation: {fontSize: '10px', color: '#555', fontWeight: 'bold', margin: '-2px 0 10px 5px'},
  instructions: {fontSize: '11px', color: '#555', backgroundColor: '#f1f9ff', padding: '10px', border: '1px solid #d4e6f1', margin: '5px 0'},
  mainButton: {stretch: 'horizontal', fontWeight: 'bold', margin: '10px 0'},
  drawButton: {stretch: 'horizontal', color: '#2c3e50', backgroundColor: '#ecf0f1', border: '1px solid #bdc3c7', margin: '2px'},
  stopButton: {stretch: 'horizontal', color: '#2c3e50', backgroundColor: '#ffffff', border: '1px solid #bdc3c7', margin: '2px'},
  deleteButton: {stretch: 'horizontal', margin: '2px'},
  mapAnalisisBtn: {position: 'bottom-left', fontWeight: 'bold', color: '#e67e22'}
};

// --- 2. PERSIAPAN DATA ---
var jawaTimur = ee.FeatureCollection("FAO/GAUL/2015/level1").filter(ee.Filter.eq('ADM1_NAME', 'Jawa Timur'));
var kabKota = ee.FeatureCollection("FAO/GAUL/2015/level2").filter(ee.Filter.eq('ADM1_NAME', 'Jawa Timur')).sort('ADM2_NAME');

kabKota.aggregate_array('ADM2_NAME').evaluate(function(names) {
  if (names) {
    names.unshift('Seluruh Jawa Timur');
    mulaiAplikasi(names);
  }
});

// --- [UJI] alat bantu waktu ---
function dua(n) { return (n < 10 ? '0' : '') + n; }
function jamSekarang() {
  var d = new Date();
  return d.getFullYear() + '-' + dua(d.getMonth() + 1) + '-' + dua(d.getDate()) + ' ' +
         dua(d.getHours()) + ':' + dua(d.getMinutes()) + ':' + dua(d.getSeconds());
}
function detik(ms) { return (ms / 1000).toFixed(2); }

// --- 3. MEMBANGUN ANTARMUKA (UI) ---
function mulaiAplikasi(daftarWilayah) {
  ui.root.clear();

  var panelSiswa = ui.Panel({
    style: {width: '360px', padding: '15px', border: '1px solid #bdc3c7', backgroundColor: '#ffffff'}
  });

  var peta = ui.Map();
  peta.setOptions('HYBRID');
  peta.centerObject(jawaTimur, 7.5);

  ui.root.add(ui.SplitPanel(panelSiswa, peta));

  // --- [UJI] PANEL UJI WAKTU ---
  var panelUji = ui.Panel({style: {border: '2px solid #c0392b', padding: '6px', margin: '0 0 8px 0', backgroundColor: '#fdf2f2'}});
  panelUji.add(ui.Label('⏱️ UJI WAKTU (versi uji, bukan untuk siswa)', {fontWeight: 'bold', fontSize: '13px', color: '#c0392b', margin: '0 0 4px 0', backgroundColor: '#fdf2f2'}));
  var infoPerangkat = 'tidak terbaca';
  try { infoPerangkat = navigator.userAgent; } catch (e) { /* biarkan */ }
  panelUji.add(ui.Label('Dibuka: ' + jamSekarang(), {fontSize: '10px', margin: '0', backgroundColor: '#fdf2f2'}));
  panelUji.add(ui.Label('Perangkat: ' + infoPerangkat, {fontSize: '9px', color: '#555', margin: '0 0 4px 0', backgroundColor: '#fdf2f2'}));
  panelUji.add(ui.Label('Uji: peta ' + BULAN_UJI + ' ' + TAHUN_UJI + ', ' + WILAYAH_UJI + '; grafik kotak uji 122,7 km².', {fontSize: '10px', margin: '0 0 4px 0', backgroundColor: '#fdf2f2'}));
  var labelStatus = ui.Label('Siap. Tekan TAMPILKAN KONDISI WILAYAH.', {fontSize: '11px', fontWeight: 'bold', color: '#2c3e50', margin: '2px 0', backgroundColor: '#fdf2f2'});
  panelUji.add(labelStatus);
  var panelHasil = ui.Panel({style: {margin: '2px 0 0 0', backgroundColor: '#fdf2f2'}});
  panelUji.add(panelHasil);
  panelSiswa.add(panelUji);

  var ukur = null; // pengukuran yang sedang berjalan

  function catatHasil(teks) {
    panelHasil.add(ui.Label(teks, {fontSize: '12px', fontWeight: 'bold', color: '#1e8449', margin: '1px 0', backgroundColor: '#fdf2f2'}));
  }

  function mulaiUkur(jenis) {
    if (ukur) {
      labelStatus.setValue('Tunggu, pengukuran ' + ukur.jenis + ' masih berjalan.');
      return false;
    }
    ukur = {jenis: jenis, t0: Date.now(), tLapisan: null, tNol: null, pernahTertunda: false,
            idTenang: null, idBatas: null, lapisanSiap: false};
    var u = ukur;
    u.idBatas = ui.util.setTimeout(function() {
      if (ukur === u) { akhiriUkur('❌ ' + jenis + ': tidak selesai dalam ' + (BATAS_MS / 1000) + ' s'); }
    }, BATAS_MS);
    labelStatus.setValue('Mengukur ' + jenis + '… jangan sentuh peta.');
    return true;
  }

  function akhiriUkur(teksHasil) {
    if (!ukur) return;
    if (ukur.idTenang !== null) ui.util.clearTimeout(ukur.idTenang);
    if (ukur.idBatas !== null) ui.util.clearTimeout(ukur.idBatas);
    ukur = null;
    catatHasil(teksHasil + '  [' + jamSekarang().slice(11) + ']');
    labelStatus.setValue('Selesai. Ambil tangkapan layar panel ini.');
  }

  function tetapkanHasilPeta() {
    if (!ukur || ukur.jenis !== 'peta') return;
    var total = ukur.tNol - ukur.t0;
    var lapisan = ukur.tLapisan - ukur.t0;
    var catatan = ukur.pernahTertunda ? '' : ' (cek: tidak terlihat petak tertunda)';
    akhiriUkur('✅ Peta: ' + detik(total) + ' s (lapisan dipasang ' + detik(lapisan) + ' s)' + catatan);
  }

  // Dipanggil GEE setiap kali satu petak peta selesai dimuat.
  // Isinya: daftar, satu nilai per lapisan, berupa bagian petak yang masih dimuat (0 = selesai).
  peta.onTileLoaded(function(tertunda) {
    if (!ukur || ukur.jenis !== 'peta' || !ukur.lapisanSiap) return;
    var jumlah = tertunda ? tertunda.length : 0;
    if (jumlah < peta.layers().length()) return;
    var semuaNol = true;
    for (var i = 0; i < jumlah; i++) {
      if (tertunda[i] !== 0) { semuaNol = false; }
    }
    if (!semuaNol) {
      ukur.pernahTertunda = true;
      if (ukur.idTenang !== null) { ui.util.clearTimeout(ukur.idTenang); ukur.idTenang = null; }
      labelStatus.setValue('Mengukur peta… petak masih dimuat.');
      return;
    }
    ukur.tNol = Date.now();
    labelStatus.setValue('Peta tampak selesai pada ' + detik(ukur.tNol - ukur.t0) +
                         ' s. Memastikan tidak ada petak baru (10 detik)…');
    if (ukur.idTenang !== null) ui.util.clearTimeout(ukur.idTenang);
    ukur.idTenang = ui.util.setTimeout(tetapkanHasilPeta, JEDA_TENANG_MS);
  });

  // BAGIAN JUDUL
  panelSiswa.add(ui.Label('Dashboard Kondisi Kekeringan Jawa Timur', styles.title));
  panelSiswa.add(ui.Label('Mari memantau kesehatan air dan tanaman di Jawa Timur!', styles.subtitle));

  // --- LANGKAH 1 ---
  panelSiswa.add(ui.Label('Langkah 1: Pilih Periode 🗓️', styles.stepTitle));
  var pilihTahun = ui.Select({items: ['2020', '2021', '2022', '2023', '2024'], value: TAHUN_UJI, style: {stretch: 'horizontal'}}); // [UJI] nilai awal
  var daftarBulan = [
    {label: 'Mei (Awal Kemarau)', value: 5},
    {label: 'Agustus (Puncak Awal)', value: 8},
    {label: 'September (Paling Kering)', value: 9},
    {label: 'Oktober (Akhir Kemarau)', value: 10}
  ];
  var pilihBulan = ui.Select({
    items: daftarBulan.map(function(b){return b.label}),
    value: BULAN_UJI, // [UJI] nilai awal
    style: {stretch: 'horizontal'}
  });
  panelSiswa.add(ui.Panel([pilihTahun, pilihBulan], ui.Panel.Layout.Flow('horizontal')));
  panelSiswa.add(ui.Label('Keterangan: Gunakan untuk membandingkan kondisi vegetasi pada tahun yang berbeda.', styles.explanation));

  // --- LANGKAH 2 ---
  panelSiswa.add(ui.Label('Langkah 2: Pilih Lokasi 📍', styles.stepTitle));
  var pilihWilayah = ui.Select({items: daftarWilayah, value: WILAYAH_UJI, style: {stretch: 'horizontal'}}); // [UJI] nilai awal
  panelSiswa.add(pilihWilayah);
  panelSiswa.add(ui.Label('Keterangan: Pilih kabupaten tertentu untuk melihat analisis yang lebih spesifik.', styles.explanation));

  var tombolUpdate = ui.Button({
    label: '🚀 TAMPILKAN KONDISI WILAYAH',
    onClick: buatPetaNDDI,
    style: styles.mainButton
  });
  panelSiswa.add(tombolUpdate);
  panelSiswa.add(ui.Label('Keterangan: Tombol ini akan memproses data satelit dan memunculkan warna kekeringan di peta.', styles.explanation));
  panelSiswa.add(ui.Label('💡 Cara Baca: Warna MERAH = Sangat Kering. Warna HIJAU = Segar/Cukup Air.', styles.instructions));

  // --- LANGKAH 3 ---
  panelSiswa.add(ui.Label('Langkah 3: Ambil Sampel Area 📈', styles.stepTitle));

  var layerSampel = ui.Map.GeometryLayer({geometries: [AREA_UJI], name: 'area_sampel', color: '#d35400'}); // [UJI] kotak uji sudah tergambar
  var toolsGambar = peta.drawingTools();
  toolsGambar.setShown(false);
  while (toolsGambar.layers().length() > 0) { toolsGambar.layers().remove(toolsGambar.layers().get(0)); }
  toolsGambar.layers().add(layerSampel);

  function resetSemuaArea() {
    var geometries = layerSampel.geometries();
    while (geometries.length() > 0) { geometries.remove(geometries.get(0)); }
    panelGrafik.style().set('shown', false);
    toolsGambar.stop();
  }

  var btnKotak = ui.Button('⬛ Kotak', function(){ resetSemuaArea(); toolsGambar.setShape('rectangle'); toolsGambar.draw(); }, false, styles.drawButton);
  var btnPoligon = ui.Button('🔺 Polygon', function(){ resetSemuaArea(); toolsGambar.setShape('polygon'); toolsGambar.draw(); }, false, styles.drawButton);
  var btnGeser = ui.Button('✋ Geser Peta', function(){ toolsGambar.stop(); }, false, styles.stopButton);
  var btnHapus = ui.Button('🗑️ Hapus Kotak', resetSemuaArea, false, styles.deleteButton);

  panelSiswa.add(ui.Panel([btnKotak, btnPoligon], ui.Panel.Layout.Flow('horizontal')));
  panelSiswa.add(ui.Panel([btnGeser, btnHapus], ui.Panel.Layout.Flow('horizontal')));
  panelSiswa.add(ui.Label('Keterangan: Klik "Geser Peta" jika ingin menggeser layar tanpa menggambar.', styles.explanation));

  // --- LEGENDA ---
  var legenda = ui.Panel({style: {position: 'bottom-right', padding: '8px 15px', backgroundColor: 'white', border: '1px solid #999'}});
  legenda.add(ui.Label('Tingkat Kekeringan', {fontWeight: 'bold', fontSize: '12px', margin: '0 0 4px 0'}));
  var buatBarisLegenda = function(warna, teks) {
    var kotak = ui.Label({style: {backgroundColor: warna, padding: '8px', border: '0.5px solid #555', margin: '0 5px 0 0'}});
    var label = ui.Label({value: teks, style: {margin: '0', fontSize: '11px'}});
    return ui.Panel({widgets: [kotak, label], layout: ui.Panel.Layout.Flow('horizontal')});
  };
  legenda.add(buatBarisLegenda('#FF0000', 'Sangat Kering (Bahaya)'));
  legenda.add(buatBarisLegenda('#FFA500', 'Kering'));
  legenda.add(buatBarisLegenda('#FFFF00', 'Agak Kering'));
  legenda.add(buatBarisLegenda('#00FF00', 'Normal (Basah)'));
  legenda.add(buatBarisLegenda('#006400', 'Sangat Basah/Hutan'));
  peta.add(legenda);

  var panelGrafik = ui.Panel({style: {position: 'bottom-right', width: '450px', shown: false, padding: '10px', border: '2px solid #e67e22', borderRadius: '10px'}});
  peta.add(panelGrafik);

  var tombolAnalisisTren = ui.Button({label: '📈 ANALISIS TREN AREA', onClick: buatGrafikTren, style: styles.mapAnalisisBtn});
  peta.add(tombolAnalisisTren);

  // --- 4. RUMUS NDDI (sama dengan aplikasi siswa) ---
  function hitungNDDI(img) {
    var nir = img.select('sur_refl_b02').multiply(0.0001);
    var swir = img.select('sur_refl_b07').multiply(0.0001);
    var ndvi = img.select('NDVI').multiply(0.0001);
    var ndwi = nir.subtract(swir).divide(nir.add(swir));
    var nddi = ndvi.subtract(ndwi).divide(ndvi.add(ndwi)).rename('NDDI');
    return nddi.copyProperties(img, ['system:time_start']);
  }

  // --- 5. LOGIKA EKSEKUSI ---
  function buatPetaNDDI() {
    if (!mulaiUkur('peta')) return; // [UJI] stopwatch mulai saat tombol ditekan
    peta.layers().reset();
    var thn = parseInt(pilihTahun.getValue());
    var blnVal = daftarBulan.filter(function(b){return b.label === pilihBulan.getValue()})[0].value;
    var namaWil = pilihWilayah.getValue();
    var geoWil = (namaWil === 'Seluruh Jawa Timur') ? jawaTimur : kabKota.filter(ee.Filter.eq('ADM2_NAME', namaWil));

    var koleksi = ee.ImageCollection('MODIS/061/MOD13Q1')
      .filter(ee.Filter.calendarRange(thn, thn, 'year'))
      .filter(ee.Filter.calendarRange(blnVal, blnVal, 'month'));

    koleksi.size().evaluate(function(s, galat){
      if (galat) { akhiriUkur('❌ Peta: galat ' + galat); return; } // [UJI]
      if(s === 0) { akhiriUkur('❌ Peta: data bulan tersebut belum tersedia'); return; } // [UJI]
      var citraNDDI = koleksi.map(hitungNDDI).mean().clip(geoWil);
      peta.addLayer(citraNDDI, {min: 0.2, max: 0.8, palette: ['006400', '00FF00', 'FFFF00', 'FFA500', 'FF0000']}, 'Peta Kekeringan');
      peta.addLayer(ee.Image().byte().paint({featureCollection: geoWil, color: 1, width: 2}), {palette: ['#2c3e50']}, 'Batas Wilayah');
      if (ukur && ukur.jenis === 'peta') { ukur.tLapisan = Date.now(); ukur.lapisanSiap = true; } // [UJI]
    });
    peta.centerObject(geoWil, (namaWil === 'Seluruh Jawa Timur') ? 7.5 : 10);
  }

  function buatGrafikTren() {
    var aoi = layerSampel.getEeObject();
    if (layerSampel.geometries().length() === 0) { // [UJI] pemeriksaan sisi klien
      labelStatus.setValue('Kotak uji terhapus. Muat ulang halaman.');
      return;
    }
    if (!mulaiUkur('grafik')) return; // [UJI] stopwatch mulai saat tombol ditekan

    panelGrafik.style().set('shown', true);
    panelGrafik.clear();
    panelGrafik.add(ui.Label('⏳ Menghitung data...', {fontSize: '11px', color: 'gray'}));

    var thn = parseInt(pilihTahun.getValue());
    var koleksiGrafik = ee.ImageCollection('MODIS/061/MOD13Q1')
      .filter(ee.Filter.calendarRange(thn, thn, 'year'))
      .map(hitungNDDI);

    koleksiGrafik.size().evaluate(function(jumlah, galat) {
      if (galat) { akhiriUkur('❌ Grafik: galat ' + galat); return; } // [UJI]
      if (jumlah === 0) {
        panelGrafik.clear();
        panelGrafik.add(ui.Label('❌ Tidak ada data untuk tahun ' + thn, {color: 'red', fontWeight: 'bold'}));
        akhiriUkur('❌ Grafik: tidak ada data'); // [UJI]
        return;
      }

      // [UJI] Deret waktu yang sama dengan ui.Chart.image.series (rata-rata, skala 5.000 m),
      // dihitung sebagai tabel data supaya waktu tibanya dapat dicatat.
      var tabelServer = koleksiGrafik.map(function(img) {
        var nilai = img.reduceRegion({reducer: ee.Reducer.mean(), geometry: aoi, scale: 5000}).get('NDDI');
        var tanggal = ee.String('Date(').cat(img.date().millis().format()).cat(')');
        return ee.Feature(null, {row: ee.List([tanggal, nilai])});
      }).aggregate_array('row');
      var kepala = ee.List([[{label: 'Tanggal', role: 'domain', type: 'date'},
                             {label: 'NDDI', role: 'data', type: 'number'}]]);

      kepala.cat(tabelServer).evaluate(function(tabelKlien, galat2) {
        if (galat2) { akhiriUkur('❌ Grafik: galat ' + galat2); return; }
        var tData = Date.now();
        var chart = ui.Chart(tabelKlien).setChartType('LineChart').setOptions({
          title: 'Tren Kekeringan Tahun ' + thn,
          vAxis: {title: 'Skor NDDI', viewWindow: {min: 0, max: 1}},
          hAxis: {format: 'MMM'}, colors: ['#e67e22'], lineWidth: 3, pointSize: 4, curveType: 'function',
          legend: {position: 'right'}
        });

        panelGrafik.clear();
        panelGrafik.add(chart);
        panelGrafik.add(ui.Button('✖️ Tutup Grafik', function(){ panelGrafik.style().set('shown', false); }, false, {stretch: 'horizontal', color: '#e74c3c'}));
        if (ukur && ukur.jenis === 'grafik') {
          var tTampil = Date.now();
          akhiriUkur('✅ Grafik: ' + detik(tTampil - ukur.t0) + ' s (data tiba ' + detik(tData - ukur.t0) + ' s; ' +
                     (tabelKlien.length - 1) + ' titik)');
        }
      });
    });
  }

  // [UJI] Peta TIDAK digambar otomatis saat dibuka (di aplikasi siswa: buatPetaNDDI();).
}
